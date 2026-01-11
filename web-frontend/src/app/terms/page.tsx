import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '利用規約',
  description:
    'EKITOILET(エキトイレ)の利用規約。サービスの利用条件、禁止事項、免責事項などを定めています。',
  openGraph: {
    title: '利用規約 | EKITOILET(エキトイレ)',
    description: 'EKITOILET(エキトイレ)の利用規約。',
    type: 'website',
    locale: 'ja_JP',
    siteName: 'EKITOILET(エキトイレ)',
  },
  alternates: {
    canonical: 'https://ekitoilet.com/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen relative">
      {/* 背景グリッドパターン */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none" />

      {/* ヘッダー */}
      <header className="sticky top-0 z-40 bg-[var(--background)]/95 backdrop-blur border-b border-[var(--border)]">
        <div className="container mx-auto px-4 py-3 max-w-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-glow)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">トップに戻る</span>
          </Link>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <article className="bg-[var(--card)] rounded-xl p-6 md:p-8 border border-[var(--border)] shadow-sm">
          <h1 className="text-2xl font-bold mb-2">エキトイレ 利用規約</h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            最終更新日：2025年1月11日
          </p>

          <div className="space-y-8 text-sm leading-relaxed">
            {/* 第1条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第1条（適用）</h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  本利用規約（以下「本規約」といいます）は、篠原
                  翼（以下「運営者」といいます）が提供する「エキトイレ」（以下「本サービス」といいます）の利用条件を定めるものです。
                </li>
                <li>
                  ユーザーは、本サービスを利用することにより、本規約に同意したものとみなされます。
                </li>
                <li>
                  本規約に同意いただけない場合は、本サービスをご利用いただけません。
                </li>
              </ol>
            </section>

            {/* 第2条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第2条（定義）</h2>
              <p className="text-[var(--color-text-secondary)] mb-2">
                本規約において使用する用語の定義は、以下のとおりとします。
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  「ユーザー」とは、本サービスを利用するすべての方をいいます。
                </li>
                <li>
                  「登録ユーザー」とは、第4条に基づきユーザー登録を行ったユーザーをいいます。
                </li>
                <li>
                  「コンテンツ」とは、本サービス上で提供される文章、画像、データその他の情報をいいます。
                </li>
                <li>
                  「投稿コンテンツ」とは、ユーザーが本サービス上に投稿した口コミ、評価その他の情報をいいます。
                </li>
              </ol>
            </section>

            {/* 第3条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第3条（本サービスの内容）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  本サービスは、東京都内のJR駅のトイレ情報を検索・閲覧できるサービスです。
                </li>
                <li>
                  本サービスで提供する主な機能は以下のとおりです。
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>駅名・路線による検索機能</li>
                    <li>現在地周辺のトイレ検索機能</li>
                    <li>トイレの設備情報の閲覧</li>
                    <li>口コミ・評価機能（登録ユーザーのみ、将来提供予定）</li>
                  </ul>
                </li>
                <li>
                  運営者は、ユーザーへの事前の通知なく、本サービスの内容を変更または機能を追加・削除することがあります。
                </li>
              </ol>
            </section>

            {/* 第4条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第4条（ユーザー登録）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  本サービスの一部機能は、ユーザー登録を行った登録ユーザーのみが利用できます。
                </li>
                <li>
                  ユーザー登録を希望する方は、運営者の定める方法により、以下の情報を登録するものとします。
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>メールアドレス</li>
                    <li>パスワード</li>
                  </ul>
                </li>
                <li>
                  運営者は、以下の場合にユーザー登録を拒否することがあります。
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>登録内容に虚偽があった場合</li>
                    <li>過去に本規約に違反したことがある場合</li>
                    <li>その他運営者が不適切と判断した場合</li>
                  </ul>
                </li>
                <li>
                  登録ユーザーは、登録情報に変更があった場合、速やかに変更手続きを行うものとします。
                </li>
              </ol>
            </section>

            {/* 第5条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第5条（アカウントの管理）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  登録ユーザーは、自己の責任においてアカウント情報（メールアドレス・パスワード）を管理するものとします。
                </li>
                <li>
                  登録ユーザーは、アカウント情報を第三者に譲渡、貸与、または共有してはなりません。
                </li>
                <li>
                  アカウント情報の管理不十分、第三者の使用等による損害の責任は、登録ユーザーが負うものとし、運営者は一切の責任を負いません。
                </li>
                <li>
                  登録ユーザーは、アカウント情報が第三者に漏洩した場合、または不正使用の恐れがある場合、直ちに運営者に連絡するものとします。
                </li>
              </ol>
            </section>

            {/* 第6条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第6条（料金）</h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>本サービスの基本機能は無料でご利用いただけます。</li>
                <li>
                  運営者は、将来的に有料機能を追加する場合があります。その場合、事前にユーザーに告知し、有料機能の内容および料金を明示します。
                </li>
                <li>
                  有料機能の利用は、ユーザーの任意とし、同意なく課金されることはありません。
                </li>
              </ol>
            </section>

            {/* 第7条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第7条（広告）</h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  本サービスには、運営者または第三者の広告が表示される場合があります。
                </li>
                <li>
                  本サービスには、アフィリエイトリンクが含まれる場合があります。
                </li>
                <li>
                  広告およびアフィリエイトリンク先のサービス・商品について、運営者は一切の責任を負いません。
                </li>
              </ol>
            </section>

            {/* 第8条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第8条（位置情報の取得）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  本サービスの「現在地周辺検索」機能を利用する場合、ユーザーの位置情報を取得します。
                </li>
                <li>
                  取得した位置情報は、周辺のトイレを検索する目的にのみ使用し、サーバーへの保存は行いません。
                </li>
                <li>
                  位置情報の取得は、ユーザーの許可に基づいて行われます。許可しない場合でも、本サービスの他の機能はご利用いただけます。
                </li>
              </ol>
            </section>

            {/* 第9条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第9条（アクセス解析）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  本サービスでは、サービス向上のためにアクセス解析ツールを使用しています。
                </li>
                <li>
                  アクセス解析により収集される情報は、個人を特定するものではありません。
                </li>
                <li>
                  詳細は、別途定めるプライバシーポリシーをご確認ください。
                </li>
              </ol>
            </section>

            {/* 第10条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第10条（投稿コンテンツ）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  登録ユーザーは、口コミ・評価等のコンテンツを投稿することができます。
                </li>
                <li>
                  投稿コンテンツの著作権は、投稿した登録ユーザーに帰属します。
                </li>
                <li>
                  登録ユーザーは、運営者に対し、投稿コンテンツを以下の目的で利用することを許諾するものとします。
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>本サービス上での表示・公開</li>
                    <li>本サービスの宣伝・広告目的での利用</li>
                    <li>本サービスの改善・分析目的での利用</li>
                    <li>上記に付随する目的での複製、翻案、編集、公衆送信</li>
                  </ul>
                </li>
                <li>
                  前項の許諾は、無償、非独占的、地域の制限なく、本サービスの運営に必要な期間継続するものとします。
                </li>
                <li>
                  登録ユーザーは、投稿コンテンツについて、運営者および運営者が許諾した第三者に対し、著作者人格権を行使しないものとします。
                </li>
              </ol>
            </section>

            {/* 第11条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第11条（投稿コンテンツの削除）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  運営者は、以下の場合に投稿コンテンツを削除することがあります。
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>本規約に違反する内容の場合</li>
                    <li>法令に違反する内容の場合</li>
                    <li>公序良俗に反する内容の場合</li>
                    <li>他者の権利を侵害する内容の場合</li>
                    <li>虚偽または誤解を招く内容の場合</li>
                    <li>本サービスの運営を妨げる内容の場合</li>
                    <li>その他運営者が不適切と判断した場合</li>
                  </ul>
                </li>
                <li>
                  運営者は、投稿コンテンツの削除について、事前の通知を行う義務を負いません。
                </li>
                <li>
                  運営者は、投稿コンテンツの削除について、理由を開示する義務を負いません。
                </li>
              </ol>
            </section>

            {/* 第12条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第12条（禁止事項）</h2>
              <p className="text-[var(--color-text-secondary)] mb-2">
                ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません。
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>法令または公序良俗に違反する行為</li>
                <li>犯罪行為に関連する行為</li>
                <li>
                  運営者または第三者の知的財産権、肖像権、プライバシー、名誉その他の権利を侵害する行為
                </li>
                <li>運営者または第三者を誹謗中傷する行為</li>
                <li>虚偽の情報を投稿する行為</li>
                <li>本サービスの運営を妨害する行為</li>
                <li>不正アクセスまたはこれを試みる行為</li>
                <li>他のユーザーのアカウントを不正に使用する行為</li>
                <li>
                  本サービスを商業目的で利用する行為（運営者が許可した場合を除く）
                </li>
                <li>反社会的勢力に対する利益供与その他の協力行為</li>
                <li>その他運営者が不適切と判断する行為</li>
              </ol>
            </section>

            {/* 第13条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第13条（本サービスの停止・中断）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  運営者は、以下の場合に本サービスの全部または一部を停止・中断することがあります。
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>システムの保守・点検を行う場合</li>
                    <li>
                      火災、停電、天災等の不可抗力により運営が困難な場合
                    </li>
                    <li>システム障害が発生した場合</li>
                    <li>その他運営者が必要と判断した場合</li>
                  </ul>
                </li>
                <li>
                  運営者は、本サービスの停止・中断によりユーザーに生じた損害について、一切の責任を負いません。
                </li>
              </ol>
            </section>

            {/* 第14条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第14条（本サービスの終了）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  運営者は、ユーザーに事前に通知することにより、本サービスを終了することができます。
                </li>
                <li>
                  運営者は、本サービスの終了によりユーザーに生じた損害について、一切の責任を負いません。
                </li>
              </ol>
            </section>

            {/* 第15条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第15条（情報の正確性）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  本サービスで提供するトイレ情報は、運営者が独自に収集・更新したものです。
                </li>
                <li>
                  運営者は、提供する情報の正確性、最新性、完全性について、いかなる保証も行いません。
                </li>
                <li>
                  駅の改修工事、設備変更等により、実際の状況と異なる場合があります。
                </li>
                <li>
                  <strong>
                    ユーザーは、本サービスの情報を参考情報として利用するものとし、情報の誤り等により生じた損害について、運営者は一切の責任を負いません。
                  </strong>
                </li>
              </ol>
            </section>

            {/* 第16条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第16条（免責事項）</h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  運営者は、本サービスに事実上または法律上の瑕疵（安全性、信頼性、正確性、完全性、有効性、特定の目的への適合性、セキュリティに関する欠陥、エラーやバグ、権利侵害等を含みますが、これらに限りません）がないことを保証しません。
                </li>
                <li>
                  運営者は、本サービスの利用によりユーザーに生じた損害について、運営者の故意または重大な過失による場合を除き、一切の責任を負いません。
                </li>
                <li>
                  運営者は、ユーザー間またはユーザーと第三者との間で生じた紛争について、一切の責任を負いません。
                </li>
                <li>
                  運営者は、本サービスに掲載される広告およびリンク先のサービス・商品について、一切の責任を負いません。
                </li>
              </ol>
            </section>

            {/* 第17条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第17条（退会）</h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  登録ユーザーは、運営者の定める方法により、いつでも退会することができます。
                </li>
                <li>
                  退会した場合、登録ユーザーのアカウント情報は削除されます。ただし、投稿コンテンツは引き続き本サービス上に掲載される場合があります。
                </li>
                <li>
                  退会後、同一のメールアドレスで再登録することは可能です。ただし、以前のアカウント情報・履歴は復元されません。
                </li>
              </ol>
            </section>

            {/* 第18条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第18条（利用規約の変更）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  運営者は、必要と認めた場合、ユーザーへの事前の通知なく本規約を変更することができます。
                </li>
                <li>
                  変更後の利用規約は、本サービス上に掲示した時点で効力を生じます。
                </li>
                <li>
                  変更後に本サービスを利用した場合、ユーザーは変更後の規約に同意したものとみなされます。
                </li>
              </ol>
            </section>

            {/* 第19条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第19条（個人情報の取り扱い）
              </h2>
              <p className="text-[var(--color-text-secondary)]">
                ユーザーの個人情報の取り扱いについては、別途定めるプライバシーポリシーによるものとします。
              </p>
            </section>

            {/* 第20条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">第20条（通知）</h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>
                  運営者からユーザーへの通知は、本サービス上での掲示、登録されたメールアドレスへの送信、その他運営者が適切と判断する方法により行います。
                </li>
                <li>
                  前項の通知が本サービス上での掲示により行われた場合、掲示された時点で効力を生じます。
                </li>
                <li>
                  前項の通知がメールにより行われた場合、運営者がメールを送信した時点で効力を生じます。
                </li>
              </ol>
            </section>

            {/* 第21条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第21条（権利義務の譲渡禁止）
              </h2>
              <p className="text-[var(--color-text-secondary)]">
                ユーザーは、運営者の事前の書面による承諾なく、本規約に基づく権利義務を第三者に譲渡、承継、または担保に供することはできません。
              </p>
            </section>

            {/* 第22条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第22条（分離可能性）
              </h2>
              <p className="text-[var(--color-text-secondary)]">
                本規約のいずれかの条項が法令により無効または執行不能と判断された場合でも、本規約の他の条項は引き続き有効とします。
              </p>
            </section>

            {/* 第23条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第23条（準拠法・管轄裁判所）
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>本規約の解釈にあたっては、日本法を準拠法とします。</li>
                <li>
                  本サービスに関して紛争が生じた場合、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
                </li>
              </ol>
            </section>

            {/* 第24条 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">
                第24条（お問い合わせ）
              </h2>
              <p className="text-[var(--color-text-secondary)] mb-2">
                本規約に関するお問い合わせは、以下の連絡先までお願いいたします。
              </p>
              <ul className="text-[var(--color-text-secondary)]">
                <li>運営者：篠原 翼</li>
                <li>
                  メールアドレス：
                  <a
                    href="mailto:ekitoilet.2026@gmail.com"
                    className="text-[var(--color-accent-glow)] hover:underline"
                  >
                    ekitoilet.2026@gmail.com
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
