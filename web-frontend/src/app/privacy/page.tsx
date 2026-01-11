import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description:
    'EKITOILET(エキトイレ)のプライバシーポリシー。個人情報の取り扱い、位置情報、Cookie、アクセス解析などについて説明しています。',
  openGraph: {
    title: 'プライバシーポリシー | EKITOILET(エキトイレ)',
    description: 'EKITOILET(エキトイレ)のプライバシーポリシー。',
    type: 'website',
    locale: 'ja_JP',
    siteName: 'EKITOILET(エキトイレ)',
  },
  alternates: {
    canonical: 'https://ekitoilet.com/privacy',
  },
};

export default function PrivacyPage() {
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
          <h1 className="text-2xl font-bold mb-2">エキトイレ プライバシーポリシー</h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            最終更新日：2025年1月11日
          </p>

          <div className="space-y-8 text-sm leading-relaxed">
            {/* はじめに */}
            <section>
              <h2 className="text-lg font-semibold mb-3">はじめに</h2>
              <p className="text-[var(--color-text-secondary)]">
                篠原 翼（以下「運営者」といいます）は、「エキトイレ」（以下「本サービス」といいます）における、ユーザーの個人情報の取り扱いについて、以下のとおりプライバシーポリシー（以下「本ポリシー」といいます）を定めます。
              </p>
            </section>

            {/* 1. 収集する情報 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">1. 収集する情報</h2>
              <p className="text-[var(--color-text-secondary)] mb-4">
                運営者は、本サービスの提供にあたり、以下の情報を収集することがあります。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">1.1 ユーザーが提供する情報</h3>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-[var(--color-text-secondary)] border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      <th className="text-left py-2 pr-4">情報の種類</th>
                      <th className="text-left py-2 pr-4">収集する場面</th>
                      <th className="text-left py-2">必須/任意</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--border)]">
                      <td className="py-2 pr-4">メールアドレス</td>
                      <td className="py-2 pr-4">ユーザー登録時</td>
                      <td className="py-2">必須</td>
                    </tr>
                    <tr className="border-b border-[var(--border)]">
                      <td className="py-2 pr-4">パスワード</td>
                      <td className="py-2 pr-4">ユーザー登録時</td>
                      <td className="py-2">必須</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">口コミ・評価内容</td>
                      <td className="py-2 pr-4">投稿時</td>
                      <td className="py-2">任意</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">1.2 自動的に収集される情報</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-[var(--color-text-secondary)] border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      <th className="text-left py-2 pr-4">情報の種類</th>
                      <th className="text-left py-2">説明</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--border)]">
                      <td className="py-2 pr-4">位置情報</td>
                      <td className="py-2">「現在地周辺検索」機能利用時にユーザーの許可を得て取得</td>
                    </tr>
                    <tr className="border-b border-[var(--border)]">
                      <td className="py-2 pr-4">アクセスログ</td>
                      <td className="py-2">IPアドレス、ブラウザの種類、アクセス日時、閲覧ページ等</td>
                    </tr>
                    <tr className="border-b border-[var(--border)]">
                      <td className="py-2 pr-4">端末情報</td>
                      <td className="py-2">デバイスの種類、OS、画面サイズ等</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">Cookie情報</td>
                      <td className="py-2">本サービスおよび第三者サービスが発行するCookie</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 2. 情報の利用目的 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">2. 情報の利用目的</h2>
              <p className="text-[var(--color-text-secondary)] mb-3">
                収集した情報は、以下の目的で利用します。
              </p>
              <ol className="list-decimal list-inside space-y-3 text-[var(--color-text-secondary)]">
                <li>
                  <strong className="text-[var(--foreground)]">本サービスの提供・運営</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>ユーザー認証、アカウント管理</li>
                    <li>現在地周辺のトイレ検索機能の提供</li>
                    <li>口コミ・評価機能の提供</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[var(--foreground)]">本サービスの改善・開発</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>利用状況の分析・統計</li>
                    <li>新機能の開発・既存機能の改善</li>
                    <li>不具合の調査・修正</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[var(--foreground)]">ユーザーサポート</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>お問い合わせへの対応</li>
                    <li>重要なお知らせの配信</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[var(--foreground)]">安全性の確保</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>不正利用の検知・防止</li>
                    <li>利用規約違反への対応</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[var(--foreground)]">広告配信</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>ユーザーに適した広告の表示（第三者広告サービスを利用する場合）</li>
                  </ul>
                </li>
              </ol>
            </section>

            {/* 3. 位置情報の取り扱い */}
            <section>
              <h2 className="text-lg font-semibold mb-3">3. 位置情報の取り扱い</h2>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">3.1 取得について</h3>
              <ul className="list-disc list-inside space-y-1 text-[var(--color-text-secondary)] mb-4">
                <li>位置情報は、「現在地周辺検索」機能を利用する際に、ユーザーの許可を得て取得します。</li>
                <li>ブラウザの位置情報許可ダイアログで「許可」を選択した場合のみ取得されます。</li>
              </ul>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">3.2 利用について</h3>
              <ul className="list-disc list-inside space-y-1 text-[var(--color-text-secondary)] mb-4">
                <li>取得した位置情報は、周辺の駅トイレを検索・表示する目的にのみ使用します。</li>
                <li><strong>位置情報はサーバーに保存しません。</strong> 検索処理のみに使用し、処理完了後は破棄されます。</li>
              </ul>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">3.3 拒否について</h3>
              <p className="text-[var(--color-text-secondary)]">
                位置情報の取得を許可しない場合でも、路線検索・駅名検索など、本サービスの他の機能は問題なくご利用いただけます。
              </p>
            </section>

            {/* 4. Cookieの使用 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">4. Cookieの使用</h2>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">4.1 Cookieとは</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                Cookieとは、ウェブサイトがユーザーのブラウザに保存する小さなテキストファイルです。ユーザーの設定や利用状況を記録するために使用されます。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">4.2 本サービスでのCookieの使用目的</h3>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-[var(--color-text-secondary)] border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      <th className="text-left py-2 pr-4">種類</th>
                      <th className="text-left py-2">目的</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--border)]">
                      <td className="py-2 pr-4">必須Cookie</td>
                      <td className="py-2">ログイン状態の維持、セッション管理</td>
                    </tr>
                    <tr className="border-b border-[var(--border)]">
                      <td className="py-2 pr-4">分析Cookie</td>
                      <td className="py-2">アクセス解析（利用状況の把握・改善）</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">広告Cookie</td>
                      <td className="py-2">広告配信の最適化（第三者広告サービス利用時）</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">4.3 Cookieの管理</h3>
              <p className="text-[var(--color-text-secondary)]">
                ユーザーは、ブラウザの設定によりCookieの受け入れを拒否することができます。ただし、Cookieを無効にした場合、本サービスの一部機能が正常に動作しない可能性があります。
              </p>
            </section>

            {/* 5. アクセス解析ツール */}
            <section>
              <h2 className="text-lg font-semibold mb-3">5. アクセス解析ツール</h2>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">5.1 使用するツール</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                本サービスでは、サービス向上のためにアクセス解析ツール（Google Analytics等）を使用しています。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">5.2 収集される情報</h3>
              <p className="text-[var(--color-text-secondary)] mb-2">
                アクセス解析ツールにより、以下のような情報が収集されます。
              </p>
              <ul className="list-disc list-inside space-y-1 text-[var(--color-text-secondary)] mb-4">
                <li>アクセス日時</li>
                <li>閲覧したページ</li>
                <li>滞在時間</li>
                <li>参照元（どこから本サービスに来たか）</li>
                <li>使用しているブラウザ・OS</li>
                <li>画面解像度</li>
                <li>おおよその地域情報</li>
              </ul>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">5.3 個人の特定について</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                これらの情報は、統計データとして集計され、個人を特定するものではありません。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">5.4 Google Analyticsについて</h3>
              <p className="text-[var(--color-text-secondary)] mb-2">
                Google Analyticsを使用する場合、Googleのプライバシーポリシーが適用されます。詳細は以下をご確認ください。
              </p>
              <ul className="list-disc list-inside space-y-1 text-[var(--color-text-secondary)]">
                <li>
                  Google プライバシーポリシー：
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-glow)] hover:underline ml-1">
                    https://policies.google.com/privacy
                  </a>
                </li>
                <li>
                  Google Analytics利用規約：
                  <a href="https://marketingplatform.google.com/about/analytics/terms/jp/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-glow)] hover:underline ml-1">
                    https://marketingplatform.google.com/about/analytics/terms/jp/
                  </a>
                </li>
              </ul>
              <p className="text-[var(--color-text-secondary)] mt-2">
                ユーザーは、Google Analyticsオプトアウトアドオンをインストールすることで、Google Analyticsによる情報収集を無効化できます。
              </p>
              <ul className="list-disc list-inside text-[var(--color-text-secondary)]">
                <li>
                  オプトアウトアドオン：
                  <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-glow)] hover:underline ml-1">
                    https://tools.google.com/dlpage/gaoptout
                  </a>
                </li>
              </ul>
            </section>

            {/* 6. 第三者への情報提供 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">6. 第三者への情報提供</h2>
              <p className="text-[var(--color-text-secondary)] mb-3">
                運営者は、以下の場合を除き、ユーザーの個人情報を第三者に提供しません。
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li><strong className="text-[var(--foreground)]">ユーザーの同意がある場合</strong></li>
                <li>
                  <strong className="text-[var(--foreground)]">法令に基づく場合</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>法令に基づき開示が求められた場合</li>
                    <li>裁判所、警察等の公的機関から要請があった場合</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[var(--foreground)]">生命・身体・財産の保護のために必要な場合</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>ユーザーまたは第三者の生命、身体、財産の保護のために必要であり、本人の同意を得ることが困難な場合</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[var(--foreground)]">業務委託先への提供</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>本サービスの運営に必要な範囲で、業務委託先に情報を提供する場合があります。この場合、委託先に対して適切な管理を求めます。</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[var(--foreground)]">統計データとしての提供</strong>
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                    <li>個人を特定できない形で統計データとして利用・提供する場合があります。</li>
                  </ul>
                </li>
              </ol>
            </section>

            {/* 7. 広告配信について */}
            <section>
              <h2 className="text-lg font-semibold mb-3">7. 広告配信について</h2>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">7.1 第三者広告サービス</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                本サービスでは、第三者の広告配信サービスを利用する場合があります。これらのサービスは、ユーザーの興味に応じた広告を表示するために、Cookieを使用することがあります。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">7.2 行動ターゲティング広告</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                広告配信サービスは、本サービスおよび他のウェブサイトへのアクセス情報に基づいて、ユーザーに適した広告を配信することがあります（行動ターゲティング広告）。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">7.3 オプトアウト</h3>
              <p className="text-[var(--color-text-secondary)]">
                行動ターゲティング広告の配信を希望しない場合は、各広告配信サービスのオプトアウトページから設定を変更できます。
              </p>
            </section>

            {/* 8. 情報の管理・セキュリティ */}
            <section>
              <h2 className="text-lg font-semibold mb-3">8. 情報の管理・セキュリティ</h2>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">8.1 安全管理措置</h3>
              <p className="text-[var(--color-text-secondary)] mb-2">
                運営者は、収集した個人情報の漏洩、滅失、毀損を防止するため、以下の安全管理措置を講じます。
              </p>
              <ul className="list-disc list-inside space-y-1 text-[var(--color-text-secondary)] mb-4">
                <li>SSL/TLSによる通信の暗号化</li>
                <li>パスワードのハッシュ化保存</li>
                <li>アクセス制御の実施</li>
                <li>定期的なセキュリティ確認</li>
              </ul>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">8.2 保存期間</h3>
              <p className="text-[var(--color-text-secondary)]">
                個人情報は、利用目的の達成に必要な期間保存します。ユーザーが退会した場合、アカウント情報は速やかに削除します。ただし、法令により保存が義務付けられている情報については、所定の期間保存します。
              </p>
            </section>

            {/* 9. ユーザーの権利 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">9. ユーザーの権利</h2>
              <p className="text-[var(--color-text-secondary)] mb-3">
                ユーザーは、自己の個人情報について、以下の権利を有します。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">9.1 開示の請求</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                ユーザーは、運営者に対し、自己の個人情報の開示を請求することができます。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">9.2 訂正・追加・削除の請求</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                個人情報の内容が事実と異なる場合、ユーザーは訂正、追加、または削除を請求することができます。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">9.3 利用停止・消去の請求</h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                個人情報が利用目的の範囲を超えて取り扱われている場合、または不正な手段により取得されたものである場合、ユーザーは利用停止または消去を請求することができます。
              </p>

              <h3 className="font-semibold mb-2 text-[var(--foreground)]">9.4 請求方法</h3>
              <p className="text-[var(--color-text-secondary)]">
                上記の請求を希望される場合は、本ポリシー末尾のお問い合わせ先までご連絡ください。本人確認のうえ、合理的な期間内に対応いたします。
              </p>
            </section>

            {/* 10. 子どものプライバシー */}
            <section>
              <h2 className="text-lg font-semibold mb-3">10. 子どものプライバシー</h2>
              <p className="text-[var(--color-text-secondary)] mb-2">
                本サービスは、年齢制限を設けておりません。
              </p>
              <p className="text-[var(--color-text-secondary)] mb-2">
                未成年のユーザーは、保護者の同意を得たうえで本サービスをご利用ください。
              </p>
              <p className="text-[var(--color-text-secondary)]">
                保護者の方で、お子様が個人情報を提供していることにお気づきの場合は、お問い合わせ先までご連絡ください。適切に対応いたします。
              </p>
            </section>

            {/* 11. 本ポリシーの変更 */}
            <section>
              <h2 className="text-lg font-semibold mb-3">11. 本ポリシーの変更</h2>
              <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-secondary)]">
                <li>運営者は、法令の改正、本サービスの変更等に伴い、本ポリシーを変更することがあります。</li>
                <li>変更後のプライバシーポリシーは、本サービス上に掲示した時点で効力を生じます。</li>
                <li>重要な変更を行う場合は、本サービス上でお知らせします。</li>
                <li>変更後に本サービスを利用した場合、ユーザーは変更後のポリシーに同意したものとみなされます。</li>
              </ol>
            </section>

            {/* 12. お問い合わせ */}
            <section>
              <h2 className="text-lg font-semibold mb-3">12. お問い合わせ</h2>
              <p className="text-[var(--color-text-secondary)] mb-3">
                本ポリシーに関するお問い合わせ、個人情報の開示・訂正・削除等のご請求は、以下の連絡先までお願いいたします。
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
              <p className="text-[var(--color-text-secondary)] mt-3">
                お問い合わせいただいた内容については、確認のうえ、原則として2週間以内に回答いたします。
              </p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
