// BuddiLive / moss.restlet Login UI - React version
// FreeMarker template served as application/javascript.
(function() {
  // Capture current script src synchronously at parse time, before any async callbacks
  var _currentScriptSrc = (document.currentScript && document.currentScript.src) || '';
  var _scriptBase = _currentScriptSrc ? _currentScriptSrc.replace(/\/[^\/]*$/, '') : ('/' + '${routerAttachPoint}' + '/app');

  var CONFIG = {
    routerAttachPoint: "${routerAttachPoint}",
    activeItem: "${activeItem}",
    showLogin: ${(showLogin!true)?c},
    showRegister: ${(showRegister!false)?c},
    showForgotPassword: ${(showForgotPassword!true)?c},
    showForgotUsername: ${(showForgotUsername!false)?c},
    showRemember: ${(showRemember!true)?c},
    showDisableIpLock: ${(showDisableIpLock!true)?c},
    showCookieWarning: ${(showCookieWarning!false)?c},
    i18n: {
      LOGIN_TITLE: "${i18n("LOGIN_TITLE")?json_string}",
      REGISTER_TITLE: "${i18n("REGISTER_TITLE")?json_string}",
      RESET_TITLE: "${i18n("RESET_TITLE")?json_string}",
      FORGOT_USERNAME_TITLE: "${i18n("FORGOT_USERNAME_TITLE")?json_string}",
      IDENTIFIER_LABEL: "${i18n("IDENTIFIER_LABEL")?json_string}",
      PASSWORD_LABEL: "${i18n("PASSWORD_LABEL")?json_string}",
      NEW_PASSWORD_LABEL: "${i18n("NEW_PASSWORD_LABEL")?json_string}",
      EMAIL_LABEL: "${i18n("EMAIL_LABEL")?json_string}",
      ACTIVATION_KEY_LABEL: "${i18n("ACTIVATION_KEY_LABEL")?json_string}",
      TWO_FACTOR_LABEL: "${i18n("TWO_FACTOR_LABEL")?json_string}",
      TWO_FACTOR_SECRET_LABEL: "${i18n("TWO_FACTOR_SECRET_LABEL")?json_string}",
      TWO_FACTOR_SETUP_INSTRUCTIONS: "${i18n("TWO_FACTOR_SETUP_INSTRUCTIONS")?json_string}",
      TWO_FACTOR_BACKUP_CODES_INSTRUCTIONS: "${i18n("TWO_FACTOR_BACKUP_CODES_INSTRUCTIONS")?json_string}",
      REMEMBER_LABEL: "${i18n("REMEMBER_LABEL")?json_string}",
      REMEMBER_HELP: "${i18n("REMEMBER_HELP")?json_string}",
      DISABLE_IP_LOCK_LABEL: "${i18n("DISABLE_IP_LOCK_LABEL")?json_string}",
      DISABLE_IP_LOCK_HELP: "${i18n("DISABLE_IP_LOCK_HELP")?json_string}",
      LOGIN_LABEL: "${i18n("LOGIN_LABEL")?json_string}",
      BACK_BUTTON: "${i18n("BACK_BUTTON")?json_string}",
      CHANGE_PASSWORD_BUTTON: "${i18n("CHANGE_PASSWORD_BUTTON")?json_string}",
      SUBMIT: "${i18n("SUBMIT")?json_string}",
      OK: "${i18n("OK")?json_string}",
      PRINT: "${i18n("PRINT")?json_string}",
      RELOAD: "${i18n("RELOAD")?json_string}",
      SHOW_SECRET_BUTTON: "${i18n("SHOW_SECRET_BUTTON")?json_string}",
      CANCEL_TOTP: "${i18n("CANCEL_TOTP")?json_string}",
      GENERATE_KEY_BUTTON: "${i18n("GENERATE_KEY_BUTTON")?json_string}",
      EXISTING_KEY_BUTTON: "${i18n("EXISTING_KEY_BUTTON")?json_string}",
      CREATE_ACCOUNT_BUTTON: "${i18n("CREATE_ACCOUNT_BUTTON")?json_string}",
      RESET_PASSWORD_BUTTON: "${i18n("RESET_PASSWORD_BUTTON")?json_string}",
      WHAT_IS_THIS: "${i18n("WHAT_IS_THIS")?json_string}",
      INVALID_CREDENTIALS_MESSAGE: "${i18n("INVALID_CREDENTIALS_MESSAGE")?json_string}",
      FORCED_PASSWORD_CHANGE_MESSAGE: "${i18n("FORCED_PASSWORD_CHANGE_MESSAGE")?json_string}",
      FORCED_PASSWORD_CHANGE_ERROR_MESSAGE: "${i18n("FORCED_PASSWORD_CHANGE_ERROR_MESSAGE")?json_string}",
      TWO_FACTOR_MESSAGE: "${i18n("TWO_FACTOR_MESSAGE")?json_string}",
      INVALID_TWO_FACTOR_MESSAGE: "${i18n("INVALID_TWO_FACTOR_MESSAGE")?json_string}",
      ACTIVATION_KEY_SENT: "${i18n("ACTIVATION_KEY_SENT")?json_string}",
      UNKNOWN_ERROR_MESSAGE: "${i18n("UNKNOWN_ERROR_MESSAGE")?json_string}",
      USER_NAMES_SENT: "${i18n("USER_NAMES_SENT")?json_string}",
      COOKIES_USED_TITLE: "${i18n("COOKIES_USED_TITLE")?json_string}",
      COOKIES_USED_MESSAGE: "${i18n("COOKIES_USED_MESSAGE")?json_string}",
      YES_BUTTON: "${i18n("YES_BUTTON")?json_string}",
      NO_BUTTON: "${i18n("NO_BUTTON")?json_string}",
      PASSWORD_UNVALIDATED: "${i18n("PASSWORD_UNVALIDATED")?json_string}",
      PASSWORD_LENGTH: "${i18n("PASSWORD_LENGTH")?json_string}",
      PASSWORD_STRENGTH: "${i18n("PASSWORD_STRENGTH")?json_string}",
      PASSWORD_VARIANCE: "${i18n("PASSWORD_VARIANCE")?json_string}",
      PASSWORD_CLASSES: "${i18n("PASSWORD_CLASSES")?json_string}",
      PASSWORD_HISTORY: "${i18n("PASSWORD_HISTORY")?json_string}",
      PASSWORD_DICTIONARY: "${i18n("PASSWORD_DICTIONARY")?json_string}",
      PASSWORD_PATTERN: "${i18n("PASSWORD_PATTERN")?json_string}",
      PASSWORD_CUSTOM: "${i18n("PASSWORD_CUSTOM")?json_string}",
      PASSWORD_CONFIRMATION_MATCH: "${i18n("PASSWORD_CONFIRMATION_MATCH")?json_string}"
    }
  };

  // Inject styles
  var style = document.createElement('style');
  style.textContent = [
    '*, *::before, *::after { box-sizing: border-box; }',
    '#loginform { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 13px; }',
    '.bl-wrap { display: flex; flex-direction: column; border: 1px solid #b0b0b0; border-radius: 3px; overflow: hidden; background: #fff; max-width: 620px; }',
    '.bl-tabs { display: flex; flex-direction: row; background: #d8d8d8; border-bottom: 1px solid #b0b0b0; }',
    '.bl-tab { padding: 8px 16px; cursor: pointer; font-size: 12px; color: #444; border-right: 1px solid #c0c0c0; user-select: none; white-space: nowrap; }',
    '.bl-tab:hover { background: #e8e8e8; }',
    '.bl-tab.active { background: #fff; font-weight: 600; color: #222; border-bottom: 2px solid #fff; margin-bottom: -1px; }',
    '.bl-panel { padding: 16px; }',
    '.bl-row { display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px; }',
    '.bl-lbl { width: 140px; flex-shrink: 0; text-align: right; font-size: 12px; color: #555; padding-top: 4px; }',
    '.bl-inp { flex: 1; border: 1px solid #aaa; border-radius: 2px; padding: 3px 6px; font-size: 12px; outline: none; }',
    '.bl-inp:focus { border-color: #5090d0; box-shadow: 0 0 0 2px rgba(80,144,208,0.2); }',
    '.bl-chk-row { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; padding-left: 148px; font-size: 12px; }',
    '.bl-btn { padding: 4px 14px; border: 1px solid #888; border-radius: 2px; background: linear-gradient(to bottom,#f5f5f5,#e0e0e0); font-size: 12px; cursor: pointer; }',
    '.bl-btn:hover { background: linear-gradient(to bottom,#eaeaea,#d0d0d0); }',
    '.bl-btn.pri { background: linear-gradient(to bottom,#6090d0,#4070b0); border-color: #3060a0; color: #fff; }',
    '.bl-btn.pri:hover { background: linear-gradient(to bottom,#5080c0,#3060a0); }',
    '.bl-btn:disabled { opacity: 0.5; cursor: not-allowed; }',
    '.bl-btns { display: flex; justify-content: flex-end; gap: 6px; margin-top: 10px; }',
    '.bl-msg { min-height: 16px; font-size: 11px; color: #c00; margin: 4px 0 4px 148px; }',
    '.bl-msg.ok { color: #060; }',
    '.bl-bar { height: 6px; border-radius: 3px; margin: 2px 0 2px 148px; transition: width .3s,background-color .3s; }',
    '.bl-pwerr { font-size: 11px; color: #c00; margin: 2px 0 4px 148px; }',
    '.bl-pwwrap { margin-bottom: 0; }',
    '.bl-pw2 { display: flex; gap: 6px; flex: 1; }',
    '.bl-pw2 .bl-inp { flex: 1; }',
    '.bl-qr { text-align: center; margin-bottom: 8px; }',
    '.bl-qr img { max-width: 250px; }',
    '.bl-ta { width: 100%; height: 180px; font-family: monospace; font-size: 11px; border: 1px solid #aaa; border-radius: 2px; padding: 6px; resize: vertical; }',
    '.bl-help { background: none; border: none; cursor: pointer; color: #5090d0; font-size: 13px; padding: 0 3px; line-height: 1; flex-shrink: 0; }',
    '.bl-help:hover { color: #3060a0; }',
    'select.bl-inp { background: #fff; }',
    '.bl-extra-html { font-size: 12px; color: #555; margin: 4px 0 8px 148px; }',
    '.bl-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; z-index: 9999; }',
    '.bl-modal { background: #fff; border: 1px solid #b0b0b0; border-radius: 4px; padding: 20px 24px; max-width: 480px; width: 90%; box-shadow: 0 4px 24px rgba(0,0,0,0.18); }',
    '.bl-modal-title { font-weight: 600; font-size: 14px; margin-bottom: 10px; }',
    '.bl-modal-body { font-size: 12px; color: #333; line-height: 1.6; margin-bottom: 16px; }',
    '.bl-modal-body a { color: #4070b0; }',
    '.bl-modal-footer { display: flex; justify-content: flex-end; gap: 8px; }',
    // Mobile overrides
    '@media (max-width: 700px) {',
    '  #loginform { font-size: 16px; width: 100%; }',
    '  .bl-wrap { border: none; border-radius: 0; width: 100%; max-width: 100%; min-height: 100vh; box-sizing: border-box; }',
    '  .bl-tabs { overflow-x: auto; -webkit-overflow-scrolling: touch; flex-shrink: 0; }',
    '  .bl-tab { padding: 14px 18px; font-size: 15px; }',
    '  .bl-panel { padding: 24px 16px; box-sizing: border-box; }',
    '  .bl-row { display: grid; grid-template-columns: 1fr auto; grid-template-rows: auto auto; gap: 6px 8px; margin-bottom: 16px; align-items: center; }',
    '  .bl-lbl { grid-column: 1 / -1; width: auto; text-align: left; font-size: 14px; font-weight: 600; padding-top: 0; color: #333; }',
    '  .bl-inp { grid-column: 1; width: 100%; font-size: 16px; padding: 12px 14px; border-radius: 8px; border: 1px solid #ccc; box-sizing: border-box; background: #fff; color: #000; }',
    '  .bl-help { grid-column: 2; align-self: center; }',
    '  .bl-inp:focus { border-color: #5090d0; outline: none; }',
    '  select.bl-inp { background: #fff; color: #000; }',
    '  .bl-chk-row { padding-left: 0; font-size: 15px; margin-bottom: 16px; }',
    '  .bl-btn { padding: 13px 20px; font-size: 16px; border-radius: 8px; box-sizing: border-box; }',
    '  .bl-btn.pri { display: block; width: 100%; text-align: center; }',
    '  .bl-btns { flex-direction: column-reverse; gap: 10px; }',
    '  .bl-msg { margin-left: 0; font-size: 13px; }',
    '  .bl-bar { margin-left: 0; }',
    '  .bl-pwerr { margin-left: 0; font-size: 13px; }',
    '  .bl-pw2 { flex-direction: column; }',
    '  .bl-extra-html { margin-left: 0; }',
    '  .bl-ta { font-size: 14px; height: 160px; }',
    '  .bl-qr img { max-width: 200px; }',
    '}',
  ].join('\n');
  document.head.appendChild(style);

  // Load React from CDN then mount
  function loadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src; s.crossOrigin = 'anonymous'; s.onload = cb;
    document.head.appendChild(s);
  }

  loadScript('https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js', function() {
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js', function() {
      window.__MOSS_LOGIN_CONFIG__ = CONFIG;
      loadScript(_scriptBase + '/LoginApp.js', function() {});
    });
  });
})();
