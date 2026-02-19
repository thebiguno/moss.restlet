(function() {
  var React = window.React;
  var cfg = window.__MOSS_LOGIN_CONFIG__;
  var i18n = cfg.i18n;
  var h = React.createElement;

  function postForm(url, data, ok, fail) {
    var body = Object.keys(data).map(function(k) { return encodeURIComponent(k) + '=' + encodeURIComponent(data[k] == null ? '' : data[k]); }).join('&');
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function(r) { return r.json().then(function(j) { return { ok: r.ok, data: j }; }).catch(function() { return { ok: r.ok, data: null }; }); })
      .then(function(res) {
        var appOk = !(res.data && res.data.success === false);
        if (res.ok && appOk) ok(res.data); else fail(res.data);
      })
      .catch(function() { fail(null); });
  }

  function Row(p) { return h('div', { className: 'bl-row' }, h('label', { className: 'bl-lbl' }, p.label), p.children, p.help && h('button', { type: 'button', className: 'bl-help', title: p.help, onClick: function() { alert(p.help); } }, '?')); }
  function Btns(p) { return h('div', { className: 'bl-btns' }, p.children); }
  function Msg(p) { return h('div', { className: 'bl-msg' + (p.ok ? ' ok' : '') }, p.text || '\u00a0'); }

  function PasswordField(p) {
    var s1 = React.useState(''); var pw = s1[0]; var setPw = s1[1];
    var s2 = React.useState(''); var co = s2[0]; var setCo = s2[1];
    var s3 = React.useState(0); var st = s3[0]; var setSt = s3[1];
    var s4 = React.useState('#ccc'); var cl = s4[0]; var setCl = s4[1];
    var s5 = React.useState(''); var er = s5[0]; var setEr = s5[1];
    var s6 = React.useState(null); var ck = s6[0]; var setCk = s6[1];
    var timer = React.useRef(null);
    function validate(a, b, last) {
      if (!a && !b) { setEr(''); p.onValid && p.onValid(false); return; }
      if (!last) { setEr(i18n.PASSWORD_UNVALIDATED); p.onValid && p.onValid(false); return; }
      if (last.passed && b === a) { setEr(''); p.onValid && p.onValid(true, a); return; }
      var r = '<b>Problems</b>:<br/>';
      if (last.length === false) r += i18n.PASSWORD_LENGTH + '<br/>';
      if (last.strength === false) r += i18n.PASSWORD_STRENGTH + '<br/>';
      if (last.variance === false) r += i18n.PASSWORD_VARIANCE + '<br/>';
      if (last.classes === false) r += i18n.PASSWORD_CLASSES + '<br/>';
      if (last.history === false) r += i18n.PASSWORD_HISTORY + '<br/>';
      if (last.dictionary === false) r += i18n.PASSWORD_DICTIONARY + '<br/>';
      if (last.pattern === false) r += i18n.PASSWORD_PATTERN + '<br/>';
      if (last.custom === false) r += i18n.PASSWORD_CUSTOM + '<br/>';
      if (a && b !== a) r += i18n.PASSWORD_CONFIRMATION_MATCH;
      setEr(r); p.onValid && p.onValid(false);
    }
    function check(a, b) {
      if (!a) { setSt(0); setCl('#ccc'); setEr(''); return; }
      fetch(cfg.routerAttachPoint + '/checkPassword', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'identifier=' + encodeURIComponent(p.identifier || 'anonymous') + '&secret=' + encodeURIComponent(a) })
        .then(function(r) { return r.json(); }).then(function(d) {
          if (!d) return;
          var s = Math.min(d.score || 0, 100);
          var c = s < 10 ? '#953131' : s < 20 ? '#ab5e4a' : s < 30 ? '#b17253' : s < 40 ? '#b2894f' : s < 50 ? '#b18c51' : s < 60 ? '#bc9c45' : s < 70 ? '#b5b557' : s < 80 ? '#8cac4a' : s < 90 ? '#74b254' : s < 100 ? '#4aa94a' : '#26a826';
          setSt(s); setCl(c); setCk(d); validate(a, b, d);
        }).catch(function() {});
    }
    return h('div', { className: 'bl-pwwrap' },
      h('div', { className: 'bl-row' },
        h('label', { className: 'bl-lbl' }, p.label),
        h('div', { className: 'bl-pw2' },
          h('input', { type: 'password', name: p.name, className: 'bl-inp', value: pw, onChange: function(e) { var v = e.target.value; setPw(v); clearTimeout(timer.current); timer.current = setTimeout(function() { check(v, co); }, 300); }, placeholder: i18n.PASSWORD_LABEL }),
          h('input', { type: 'password', className: 'bl-inp', value: co, onChange: function(e) { var v = e.target.value; setCo(v); validate(pw, v, ck); }, placeholder: i18n.PASSWORD_LABEL + ' \u2713' })
        )
      ),
      pw && h('div', { className: 'bl-bar', style: { width: st + '%', backgroundColor: cl } }),
      er && h('div', { className: 'bl-pwerr', dangerouslySetInnerHTML: { __html: er } })
    );
  }

  function LoginTab() {
    var S = { A: 'a', PE: 'pe', TT: 'tt', TS: 'ts', TB: 'tb' };
    var s1 = React.useState(
      cfg.activeItem === 'totpToken' ? S.TT :
      cfg.activeItem === 'totpSetup' ? S.TS :
      cfg.activeItem === 'totpBackupCodes' ? S.TB :
      S.A
    ); var step = s1[0]; var setStep = s1[1];
    var s2 = React.useState(''); var id = s2[0]; var setId = s2[1];
    var s3 = React.useState(''); var pw = s3[0]; var setPw = s3[1];
    var s4 = React.useState(false); var rem = s4[0]; var setRem = s4[1];
    var s5 = React.useState(false); var dip = s5[0]; var setDip = s5[1];
    var s6 = React.useState(''); var msg = s6[0]; var setMsg = s6[1];
    var s7 = React.useState(''); var expKey = s7[0]; var setExpKey = s7[1];
    var s8 = React.useState(false); var newPwOk = s8[0]; var setNewPwOk = s8[1];
    var s9 = React.useState(''); var newPw = s9[0]; var setNewPw = s9[1];
    var s10 = React.useState(''); var totp = s10[0]; var setTotp = s10[1];
    var s11 = React.useState(''); var qr = s11[0]; var setQr = s11[1];
    var s12 = React.useState(''); var sec = s12[0]; var setSec = s12[1];
    var s13 = React.useState(false); var showSec = s13[0]; var setShowSec = s13[1];
    var s14 = React.useState(''); var codes = s14[0]; var setCodes = s14[1];
    var s15 = React.useState(''); var setupTotp = s15[0]; var setSetupTotp = s15[1];

    React.useEffect(function() {
      if (cfg.activeItem === 'totpSetup') loadTotpSetup();
      if (cfg.activeItem === 'totpBackupCodes') loadBackupCodes();
    }, []);

    function doAuth(e) {
      if (e && e.key && e.key !== 'Enter') return;
      postForm('authentication/login', { identifier: id, password: pw, remember: rem ? 'true' : '', disableIpLock: dip ? 'true' : '' },
        function() { window.location.reload(); },
        function(d) {
          if (d && d.next === 'passwordExpired') { setExpKey(d.key || ''); setStep(S.PE); setMsg(i18n.FORCED_PASSWORD_CHANGE_MESSAGE); }
          else if (d && d.next === 'totpToken') { setStep(S.TT); setMsg(i18n.TWO_FACTOR_MESSAGE); }
          else if (d && d.next === 'totpSetup') { setStep(S.TS); loadTotpSetup(); }
          else if (d && d.next === 'totpBackupCodes') { setStep(S.TB); loadBackupCodes(); }
          else { setMsg(i18n.INVALID_CREDENTIALS_MESSAGE); }
        }
      );
    }
    function doPwExp() {
      if (!newPwOk) return;
      postForm('authentication/passwordExpired', { identifier: expKey, password: newPw }, function() { window.location.reload(); }, function() { setMsg(i18n.FORCED_PASSWORD_CHANGE_ERROR_MESSAGE); });
    }
    function doTotp(e) {
      if (e && e.key && e.key !== 'Enter') return;
      postForm('authentication/totpToken', { totpToken: totp }, function() { window.location.reload(); },
        function(d) {
          if (d && d.next === 'totpBackupCodesNeeded') { setStep(S.TB); loadBackupCodes(); }
          else if (d && d.next === 'passwordExpired') { setStep(S.PE); }
          else { setMsg(i18n.INVALID_TWO_FACTOR_MESSAGE); }
        }
      );
    }
    function loadTotpSetup() { fetch('authentication/totpSetup').then(function(r) { return r.json(); }).then(function(d) { if (d) { setQr(d.totpSharedSecretQr || ''); setSec(d.totpSharedSecret || ''); } }).catch(function() {}); }
    function doTotpDisable() { fetch('authentication/totpSetup', { method: 'DELETE' }).then(function() { window.location.reload(); }).catch(function() { window.location.reload(); }); }
    function doTotpVerify(e) {
      if (e && e.key && e.key !== 'Enter') return;
      postForm('authentication/totpSetup', { totpToken: setupTotp }, function() { setStep(S.TB); loadBackupCodes(); }, function() { setMsg(i18n.INVALID_TWO_FACTOR_MESSAGE); });
    }
    function loadBackupCodes() { fetch('authentication/generateBackupCodes', { method: 'POST' }).then(function(r) { return r.text(); }).then(function(t) { setCodes(t); }).catch(function() {}); }
    function printCodes() { var w = window.open(); w.document.write('<html><head><script>setTimeout(function(){window.print();},100);<\/script></head><body><pre>' + codes + '</pre></body></html>'); w.document.close(); w.focus(); }

    if (step === S.A) return h('div', null,
      h(Row, { label: i18n.IDENTIFIER_LABEL }, h('input', { autoFocus: true, className: 'bl-inp', value: id, onChange: function(e) { setId(e.target.value); setMsg(''); }, onKeyDown: doAuth })),
      h(Row, { label: i18n.PASSWORD_LABEL }, h('input', { type: 'password', className: 'bl-inp', value: pw, onChange: function(e) { setPw(e.target.value); setMsg(''); }, onKeyDown: doAuth })),
      cfg.showRemember && h('div', { className: 'bl-chk-row' }, h('label', null, h('input', { type: 'checkbox', checked: rem, onChange: function(e) { setRem(e.target.checked); } }), ' ', i18n.REMEMBER_LABEL), h('button', { type: 'button', className: 'bl-help', title: i18n.REMEMBER_HELP, onClick: function() { alert(i18n.REMEMBER_HELP); } }, '?')),
      cfg.showDisableIpLock && h('div', { className: 'bl-chk-row' }, h('label', null, h('input', { type: 'checkbox', checked: dip, onChange: function(e) { setDip(e.target.checked); } }), ' ', i18n.DISABLE_IP_LOCK_LABEL), h('button', { type: 'button', className: 'bl-help', title: i18n.DISABLE_IP_LOCK_HELP, onClick: function() { alert(i18n.DISABLE_IP_LOCK_HELP); } }, '?')),
      h(Msg, { text: msg }), h(Btns, null, h('button', { className: 'bl-btn pri', onClick: doAuth }, i18n.LOGIN_LABEL))
    );
    if (step === S.PE) return h('div', null,
      h('p', { style: { fontSize: 12, color: '#555', marginBottom: 10 } }, i18n.FORCED_PASSWORD_CHANGE_MESSAGE),
      h(PasswordField, { name: 'password', label: i18n.NEW_PASSWORD_LABEL, identifier: id, onValid: function(ok, val) { setNewPwOk(ok); if (val) setNewPw(val); } }),
      h(Msg, { text: msg }), h(Btns, null, h('button', { className: 'bl-btn', onClick: function() { setStep(S.A); } }, i18n.BACK_BUTTON), h('button', { className: 'bl-btn pri', disabled: !newPwOk, onClick: doPwExp }, i18n.CHANGE_PASSWORD_BUTTON))
    );
    if (step === S.TT) return h('div', null,
      h('p', { style: { fontSize: 12, color: '#555', marginBottom: 10 } }, i18n.TWO_FACTOR_MESSAGE),
      h(Row, { label: i18n.TWO_FACTOR_LABEL }, h('input', { autoFocus: true, className: 'bl-inp', value: totp, onChange: function(e) { setTotp(e.target.value); setMsg(''); }, onKeyDown: doTotp })),
      h(Msg, { text: msg }), h(Btns, null, h('button', { className: 'bl-btn', onClick: function() { setStep(S.A); } }, i18n.BACK_BUTTON), h('button', { className: 'bl-btn pri', onClick: doTotp }, i18n.SUBMIT))
    );
    if (step === S.TS) return h('div', null,
      qr && h('div', { className: 'bl-qr' }, h('img', { src: qr, alt: 'QR' })),
      showSec ? h(Row, { label: i18n.TWO_FACTOR_SECRET_LABEL }, h('input', { className: 'bl-inp', readOnly: true, value: sec })) : h('div', { className: 'bl-btns', style: { justifyContent: 'flex-start', marginBottom: 8 } }, h('button', { className: 'bl-btn', onClick: function() { setShowSec(true); } }, i18n.SHOW_SECRET_BUTTON)),
      h('p', { style: { fontSize: 12, color: '#555', marginBottom: 8 }, dangerouslySetInnerHTML: { __html: i18n.TWO_FACTOR_SETUP_INSTRUCTIONS } }),
      h(Row, { label: i18n.TWO_FACTOR_LABEL }, h('input', { className: 'bl-inp', value: setupTotp, onChange: function(e) { setSetupTotp(e.target.value); setMsg(''); }, onKeyDown: doTotpVerify })),
      h(Msg, { text: msg }), h(Btns, null, h('button', { className: 'bl-btn', onClick: function() { setStep(S.A); } }, i18n.BACK_BUTTON), h('button', { className: 'bl-btn', onClick: doTotpDisable }, i18n.CANCEL_TOTP), h('button', { className: 'bl-btn', onClick: loadTotpSetup }, i18n.RELOAD), h('button', { className: 'bl-btn pri', onClick: doTotpVerify }, i18n.SUBMIT))
    );
    if (step === S.TB) return h('div', null,
      h('textarea', { className: 'bl-ta', readOnly: true, value: codes }),
      h('p', { style: { fontSize: 12, color: '#555', margin: '8px 0' }, dangerouslySetInnerHTML: { __html: i18n.TWO_FACTOR_BACKUP_CODES_INSTRUCTIONS } }),
      h(Btns, null, h('button', { className: 'bl-btn', onClick: printCodes }, i18n.PRINT), h('button', { className: 'bl-btn pri', onClick: function() { window.location.reload(); } }, i18n.OK))
    );
    return null;
  }

  function ExtraField(p) {
    var f = p.field; var vals = p.vals; var setVals = p.setVals;
    var val = vals[f.name] !== undefined ? vals[f.name] : (f.defaultValue || '');
    function set(v) { var n = {}; for (var k in vals) n[k] = vals[k]; n[f.name] = v; setVals(n); }
    if (f.type === 'html') return h('div', { className: 'bl-extra-html', dangerouslySetInnerHTML: { __html: f.html } });
    if (f.type === 'checkbox') return h('div', { className: 'bl-chk-row' },
      h('label', null,
        h('input', { type: 'checkbox', checked: !!val, onChange: function(e) { set(e.target.checked); } }),
        ' ', h('span', { dangerouslySetInnerHTML: { __html: f.checkboxLabel || f.label } })
      ),
      f.help && h('button', { type: 'button', className: 'bl-help', title: f.help, onClick: function() { alert(f.help); } }, '?')
    );
    if (f.type === 'select') return h(Row, { label: f.label, help: f.help },
      h('select', { className: 'bl-inp', value: val, onChange: function(e) { set(e.target.value); } },
        (f.options || []).map(function(o, i) {
          return h('option', { key: i, value: o.value, disabled: !!o.disabled }, o.text);
        })
      )
    );
    return h(Row, { label: f.label, help: f.help },
      h('input', { className: 'bl-inp', value: val, onChange: function(e) { set(e.target.value); } })
    );
  }

  function RegisterTab() {
    var s1 = React.useState(false); var step2 = s1[0]; var setStep2 = s1[1];
    var s2 = React.useState(''); var email = s2[0]; var setEmail = s2[1];
    var s3 = React.useState(''); var key = s3[0]; var setKey = s3[1];
    var s4 = React.useState(false); var pwOk = s4[0]; var setPwOk = s4[1];
    var s5 = React.useState(''); var pw = s5[0]; var setPw = s5[1];
    var s6 = React.useState(''); var msg = s6[0]; var setMsg = s6[1];
    var s7 = React.useState(null); var extraFields = s7[0]; var setExtraFields = s7[1];
    var s8 = React.useState({}); var extraVals = s8[0]; var setExtraVals = s8[1];

    React.useEffect(function() {
      fetch('authentication/registerFields').then(function(r) { return r.json(); }).then(function(d) {
        var fields = Array.isArray(d) ? d : [];
        setExtraFields(fields);
        var defaults = {};
        fields.forEach(function(f) { if (f.defaultValue) defaults[f.name] = f.defaultValue; });
        setExtraVals(defaults);
      }).catch(function() { setExtraFields([]); });
    }, []);

    function buildFormData() {
      var data = { email: email };
      for (var k in extraVals) { data[k] = extraVals[k] === true ? 'on' : (extraVals[k] === false ? 'off' : extraVals[k]); }
      return data;
    }

    function doReg(e) {
      if (e && e.key && e.key !== 'Enter') return;
      postForm('authentication/register', buildFormData(),
        function() { setStep2(true); setMsg(i18n.ACTIVATION_KEY_SENT); },
        function(d) { setMsg((d && (d.message || d.msg)) || i18n.UNKNOWN_ERROR_MESSAGE); }
      );
    }
    function doActivate() {
      if (!pwOk) return;
      postForm('authentication/resetPassword', { activationKey: key, password: pw }, function() { window.location.reload(); }, function() { setMsg(i18n.UNKNOWN_ERROR_MESSAGE); });
    }

    if (!step2) return h('div', null,
      h(Row, { label: i18n.EMAIL_LABEL }, h('input', { type: 'email', autoFocus: true, className: 'bl-inp', value: email, onChange: function(e) { setEmail(e.target.value); setMsg(''); }, onKeyDown: doReg })),
      extraFields && extraFields.map(function(f, i) { return h(ExtraField, { key: i, field: f, vals: extraVals, setVals: setExtraVals }); }),
      h(Msg, { text: msg }),
      h(Btns, null,
        h('button', { className: 'bl-btn', onClick: function() { setStep2(true); } }, i18n.EXISTING_KEY_BUTTON),
        h('button', { className: 'bl-btn pri', onClick: doReg }, i18n.GENERATE_KEY_BUTTON)
      )
    );
    return h('div', null,
      h(Row, { label: i18n.ACTIVATION_KEY_LABEL }, h('input', { autoFocus: true, className: 'bl-inp', value: key, onChange: function(e) { setKey(e.target.value); setMsg(''); } })),
      h(PasswordField, { name: 'password', label: i18n.NEW_PASSWORD_LABEL, onValid: function(ok, val) { setPwOk(ok); if (val) setPw(val); } }),
      h(Msg, { text: msg, ok: msg === i18n.ACTIVATION_KEY_SENT }),
      h(Btns, null,
        h('button', { className: 'bl-btn', onClick: function() { setStep2(false); } }, i18n.BACK_BUTTON),
        h('button', { className: 'bl-btn pri', disabled: !pwOk, onClick: doActivate }, i18n.CREATE_ACCOUNT_BUTTON)
      )
    );
  }

  function ForgotPasswordTab() {
    var s1 = React.useState(false); var step2 = s1[0]; var setStep2 = s1[1];
    var s2 = React.useState(''); var id = s2[0]; var setId = s2[1];
    var s3 = React.useState(''); var key = s3[0]; var setKey = s3[1];
    var s4 = React.useState(false); var pwOk = s4[0]; var setPwOk = s4[1];
    var s5 = React.useState(''); var pw = s5[0]; var setPw = s5[1];
    var s6 = React.useState(''); var msg = s6[0]; var setMsg = s6[1];
    function doForgot(e) { if (e && e.key && e.key !== 'Enter') return; postForm('authentication/forgotPassword', { identifier: id }, function() { setStep2(true); setMsg(i18n.ACTIVATION_KEY_SENT); }, function(d) { setMsg((d && (d.message || d.msg)) || i18n.UNKNOWN_ERROR_MESSAGE); }); }
    function doReset() { if (!pwOk) return; postForm('authentication/resetPassword', { activationKey: key, password: pw }, function() { window.location.reload(); }, function() { setMsg(i18n.UNKNOWN_ERROR_MESSAGE); }); }
    if (!step2) return h('div', null, h(Row, { label: i18n.IDENTIFIER_LABEL }, h('input', { autoFocus: true, className: 'bl-inp', value: id, onChange: function(e) { setId(e.target.value); setMsg(''); }, onKeyDown: doForgot })), h(Msg, { text: msg }), h(Btns, null, h('button', { className: 'bl-btn', onClick: function() { setStep2(true); } }, i18n.EXISTING_KEY_BUTTON), h('button', { className: 'bl-btn pri', onClick: doForgot }, i18n.GENERATE_KEY_BUTTON)));
    return h('div', null, h(Row, { label: i18n.ACTIVATION_KEY_LABEL }, h('input', { autoFocus: true, className: 'bl-inp', value: key, onChange: function(e) { setKey(e.target.value); setMsg(''); } })), h(PasswordField, { name: 'password', label: i18n.NEW_PASSWORD_LABEL, onValid: function(ok, val) { setPwOk(ok); if (val) setPw(val); } }), h(Msg, { text: msg, ok: msg === i18n.ACTIVATION_KEY_SENT }), h(Btns, null, h('button', { className: 'bl-btn', onClick: function() { setStep2(false); } }, i18n.BACK_BUTTON), h('button', { className: 'bl-btn pri', disabled: !pwOk, onClick: doReset }, i18n.RESET_PASSWORD_BUTTON)));
  }

  function ForgotUsernameTab() {
    var s1 = React.useState(''); var email = s1[0]; var setEmail = s1[1];
    var s2 = React.useState(''); var msg = s2[0]; var setMsg = s2[1];
    function doSubmit(e) { if (e && e.key && e.key !== 'Enter') return; postForm('authentication/forgotUsername', { email: email }, function() { setMsg(i18n.USER_NAMES_SENT); }, function(d) { setMsg((d && (d.message || d.msg)) || i18n.UNKNOWN_ERROR_MESSAGE); }); }
    return h('div', null, h(Row, { label: i18n.EMAIL_LABEL }, h('input', { type: 'email', autoFocus: true, className: 'bl-inp', value: email, onChange: function(e) { setEmail(e.target.value); setMsg(''); }, onKeyDown: doSubmit })), h(Msg, { text: msg, ok: msg === i18n.USER_NAMES_SENT }), h(Btns, null, h('button', { className: 'bl-btn pri', onClick: doSubmit }, i18n.SUBMIT)));
  }

  function CookieBanner() {
    var lsKey = 'bl_cookies_' + window.location.href;
    var s1 = React.useState(localStorage.getItem(lsKey) !== 'true'); var show = s1[0]; var setShow = s1[1];
    if (!show) return null;
    return h('div', { className: 'bl-modal-overlay' },
      h('div', { className: 'bl-modal' },
        i18n.COOKIES_USED_TITLE && h('div', { className: 'bl-modal-title' }, i18n.COOKIES_USED_TITLE),
        h('div', { className: 'bl-modal-body', dangerouslySetInnerHTML: { __html: i18n.COOKIES_USED_MESSAGE } }),
        h('div', { className: 'bl-modal-footer' },
          h('button', { className: 'bl-btn', onClick: function() { window.location.reload(); } }, i18n.NO_BUTTON || 'No'),
          h('button', { className: 'bl-btn pri', onClick: function() { localStorage.setItem(lsKey, 'true'); setShow(false); } }, i18n.YES_BUTTON || 'Yes')
        )
      )
    );
  }

  var TABS = [];
  if (cfg.showLogin) TABS.push({ id: 'login', label: i18n.LOGIN_TITLE, C: LoginTab });
  if (cfg.showRegister) TABS.push({ id: 'register', label: i18n.REGISTER_TITLE, C: RegisterTab });
  if (cfg.showForgotPassword) TABS.push({ id: 'forgot', label: i18n.RESET_TITLE, C: ForgotPasswordTab });
  if (cfg.showForgotUsername) TABS.push({ id: 'forgotUser', label: i18n.FORGOT_USERNAME_TITLE, C: ForgotUsernameTab });

  function App() {
    var s1 = React.useState(TABS.length > 0 ? TABS[0].id : ''); var activeTab = s1[0]; var setActiveTab = s1[1];
    var current = TABS.find(function(t) { return t.id === activeTab; });
    return h('div', null,
      cfg.showCookieWarning && h(CookieBanner),
      h('div', { className: 'bl-wrap' },
        TABS.length > 1 && h('div', { className: 'bl-tabs' },
          TABS.map(function(t) { return h('div', { key: t.id, className: 'bl-tab' + (t.id === activeTab ? ' active' : ''), onClick: function() { setActiveTab(t.id); } }, t.label); })
        ),
        h('div', { className: 'bl-panel' }, current ? h(current.C) : null)
      )
    );
  }

  var container = document.getElementById('loginform');
  if (container) {
    if (window.ReactDOM.createRoot) {
      window.ReactDOM.createRoot(container).render(h(App));
    } else {
      window.ReactDOM.render(h(App), container);
    }
  }
})();
