/**
 * ATRS（航空チケット予約システム）E2E テスト
 *
 * テストベース: ATRS 要件定義書
 * 対象環境   : atrs-1.8.1.SP1.RELEASE Port 8080
 * テストデータ: DB初期投入済み会員（電電花子 / 0000000001 / aaaaa11111）
 */
import { test, expect, type Page } from '@playwright/test';

// ---- テストデータ定数 ----
const MEMBER = {
  no: '0000000001',       // 電電花子
  password: 'aaaaa11111',
  kanjiName: '電電 花子',
};

// 空席照会可能範囲内の日付（本日 +30日）
function futureDate(plusDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + plusDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}/${m}/${day}`;
}

// ---- ページオブジェクト（簡易版） ----

/** ログイン画面を操作する */
async function login(page: Page, memberNo: string, password: string) {
  await page.goto('auth/login');
  await page.fill('#membershipNumber', memberNo);
  await page.fill('#password', password);
  await page.click('#login-btn');
}

/** ログアウトする */
async function logout(page: Page) {
  await page.click('.dropdown-toggle');
  await page.click('text=ログアウト');
}

/**
 * bootstrap datepicker を持つ日付フィールドへ値をセットする。
 * fill() だけでは datepicker が値を上書きするため、DOM 直接操作で change イベントを発行する。
 */
async function fillDate(page: Page, name: string, value: string) {
  await page.evaluate(({ name, value }) => {
    const input = document.querySelector(`[name="${name}"]`) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.dispatchEvent(new Event('changeDate', { bubbles: true })); // bootstrap-datepicker 用
  }, { name, value });
}

// =========================================================
// UC: A1 ログイン（正常）
// 要件: ユースケース仕様 A03-01 基本フロー
// =========================================================
test('TC-001: 正常ログイン → ようこそメッセージが表示される', async ({ page }) => {
  await login(page, MEMBER.no, MEMBER.password);

  // ログイン成功後: ヘッダーに「ようこそ 電電 花子 さま」が表示される
  await expect(page.locator('.dropdown-toggle')).toContainText('ようこそ');
  await expect(page.locator('.dropdown-toggle')).toContainText(MEMBER.kanjiName);
});

// =========================================================
// UC: A1 ログイン（異常）
// 要件: ユースケース仕様 A03-01 代替フロー②
// =========================================================
test('TC-002: 誤ったパスワードでログイン → エラーメッセージが表示される', async ({ page }) => {
  await login(page, MEMBER.no, 'wrongpassword');

  // ログイン失敗: エラーメッセージが表示される（会員番号またはパスワード不一致）
  await expect(page.locator('.alert')).toContainText('会員番号またはパスワードが確認できませんでした');
});

// =========================================================
// UC: B1 空席照会（片道）
// 要件: ユースケース仕様 A03-03 代替フロー①
// =========================================================
test('TC-003: 片道で空席照会 → 空席状況一覧が表示される', async ({ page }) => {
  // 空席照会はログイン不要（一般ユーザでも可）
  await page.goto('ticket/search?form');

  // フライト種別: OW（片道）を選択
  await page.check('input[name="ticketSearchForm.flightType"][value="OW"]');

  // 区間: 東京（羽田）→ 札幌（千歳）
  await page.selectOption('select[name="ticketSearchForm.depAirportCd"]', 'HND');
  await page.selectOption('select[name="ticketSearchForm.arrAirportCd"]', 'SPK');

  // 搭乗日をセット（datepicker を直接 DOM で操作）
  await fillDate(page, 'ticketSearchForm.outwardDate', futureDate(30));

  // 照会ボタンをクリック
  await page.click('#flights-search-button');

  // 空席状況一覧が表示されること（テーブルまたは「空席なし」メッセージ）
  await expect(page.locator('table.tablesorter, .alert-warning, .alert-danger')).toBeVisible({ timeout: 10_000 });
});

// =========================================================
// UC: A2 ログアウト
// 要件: ユースケース仕様 A03-02 基本フロー
// =========================================================
test('TC-004: ログアウト → ログインボタンが表示される', async ({ page }) => {
  await login(page, MEMBER.no, MEMBER.password);
  await expect(page.locator('.dropdown-toggle')).toContainText('ようこそ');

  await logout(page);

  // ログアウト後: ヘッダーに「ログイン」ボタンが表示される
  await expect(page.locator('a[href*="auth/login"]')).toBeVisible();
});

// =========================================================
// UC: A1 → B1 ログイン後に空席照会（会員として）
// 要件: UC B2 チケット予約の事前フロー
// =========================================================
test('TC-005: ログイン後に空席照会 → 会員として照会できる', async ({ page }) => {
  await login(page, MEMBER.no, MEMBER.password);
  await expect(page.locator('.dropdown-toggle')).toContainText('ようこそ');

  // 国内線メニューから空席照会へ
  await page.click('a[href*="ticket/search"]');

  // 片道（OW）で検索
  await page.check('input[name="ticketSearchForm.flightType"][value="OW"]');
  await page.selectOption('select[name="ticketSearchForm.depAirportCd"]', 'HND');
  await page.selectOption('select[name="ticketSearchForm.arrAirportCd"]', 'SPK');

  await fillDate(page, 'ticketSearchForm.outwardDate', futureDate(30));

  await page.click('#flights-search-button');

  await expect(page.locator('table.tablesorter, .alert-warning, .alert-danger')).toBeVisible({ timeout: 10_000 });
});
