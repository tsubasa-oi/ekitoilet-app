const fs = require("fs");
const path = require("path");

// CSVファイルのパス
const inputFile = path.join(__dirname, "toiletlist.csv");
const outputFile = path.join(__dirname, "toiletlist_quoted.csv");

/**
 * 改行を含むセル（RFC4180のクオート付きフィールド）に対応しつつ、
 * `至近号車(編成)` 列「以外」をダブルクオートで囲む。
 *
 * - `至近号車(編成)` は入力の“raw表現”をそのまま出力（既存クオート/改行を保持）
 * - それ以外は値をエスケープして `"..."` で出力
 */

function parseCsvPreserveRaw(content) {
  const rows = [];
  let row = [];
  let fieldRaw = "";
  let fieldValue = "";
  let inQuotes = false;

  // CRLF/CR を LF に正規化（ただしクオート内改行もLFとして扱う）
  const s = content.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  function pushField() {
    row.push({ raw: fieldRaw, value: fieldValue });
    fieldRaw = "";
    fieldValue = "";
  }

  function pushRow() {
    // 最終行の空行は除外（Excel等で末尾に改行があるケース）
    if (row.length === 1 && row[0].raw === "" && row[0].value === "") {
      row = [];
      return;
    }
    rows.push(row);
    row = [];
  }

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const next = i + 1 < s.length ? s[i + 1] : "";

    if (ch === '"') {
      fieldRaw += ch;
      if (inQuotes && next === '"') {
        // エスケープされたダブルクオート（"" -> "）
        fieldRaw += next;
        fieldValue += '"';
        i++;
        continue;
      }
      inQuotes = !inQuotes;
      continue;
    }

    if (ch === "," && !inQuotes) {
      pushField();
      continue;
    }

    if (ch === "\n" && !inQuotes) {
      pushField();
      pushRow();
      continue;
    }

    fieldRaw += ch;
    fieldValue += ch;
  }

  // EOF
  pushField();
  if (row.length > 0) pushRow();
  return rows;
}

function quoteValue(value) {
  const escaped = String(value).replace(/"/g, '""');
  return `"${escaped}"`;
  }

// CSVファイルを読み込む
const csvContent = fs.readFileSync(inputFile, "utf-8");
const rows = parseCsvPreserveRaw(csvContent);
if (rows.length === 0) {
  throw new Error("CSVが空です");
}

// ヘッダーから「至近号車(編成)」の列インデックスを特定
const header = rows[0].map((c) => c.value.trim());
const nearestCarHeader = "至近号車(編成)";
const nearestCarIndex = header.indexOf(nearestCarHeader);
if (nearestCarIndex === -1) {
  throw new Error(`ヘッダーに「${nearestCarHeader}」が見つかりませんでした`);
}

const outLines = [];

// ヘッダーはそのまま出力（元データ互換を優先）
outLines.push(header.join(","));

for (let r = 1; r < rows.length; r++) {
  const cols = rows[r];
  const outCols = cols.map((c, idx) => {
    if (idx === nearestCarIndex) {
      // 至近号車(編成)はraw表現をそのまま（既存クオート/改行/カンマを保持）
      return c.raw;
    }
    return quoteValue(c.value.trim());
  });
  outLines.push(outCols.join(","));
}

const outputContent = outLines.join("\n");
fs.writeFileSync(outputFile, outputContent, "utf-8");

console.log(`処理完了: ${outputFile} に出力しました`);
console.log(`元の行数: ${rows.length}`);
console.log(`処理後の行数: ${outLines.length}`);
console.log(`除外列: ${nearestCarHeader} (index=${nearestCarIndex})`);
