// Headless regression checks of the real screen handlers. Native UI is mocked;
// these checks do not replace tapping through the flow on a device.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
const names = new Proxy({}, { get: (_, key) => key });
const actualTheme={};
vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(root,'src/theme/tokens.ts'),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports:actualTheme});
assert.equal(actualTheme.spacing['2xl'],24,'Actual theme spacing must exist before importing screens');
assert.equal(actualTheme.colors.primary,'#146C43');

function screen(file, exportName, props = {}, store = {}) {
  const state = [];
  const effects = [];
  const pending = [];
  const timeouts = [];
  const intervals = [];
  let cursor = 0;
  const react = {
    createElement: (type, attrs, ...children) => ({
      type,
      props: attrs ?? {},
      children,
    }),
    useState(initial) {
      const slot = cursor++;
      if (!(slot in state)) state[slot] = initial;
      return [
        state[slot],
        (value) => {
          state[slot] =
            typeof value === "function" ? value(state[slot]) : value;
        },
      ];
    },
    useEffect(callback, deps) {
      const slot = cursor++;
      if (!effects[slot] || deps.some((dep, i) => dep !== effects[slot][i])) {
        effects[slot] = deps;
        pending.push(callback);
      }
    },
    useMemo: (callback) => callback(),
  };
  const native = {
    ...names,
    StyleSheet: { create: (x) => x },
    Keyboard: { dismiss() {} },
    Platform: { OS: "ios" },
  };
  const requireMock = (spec) => {
    if (spec.includes("demo/store"))
      return {
        useDemoStore: {
          getState: () => ({
            profileName: "Nguyễn Văn An",
            setProfileName() {},
          }),
        },
      };
    if (spec === "react") return react;
    if (spec === "react-native")
      return new Proxy(native, {
        get: (target, key) => target[key] ?? key,
      });
    if (spec === "react-native-reanimated")
      return {
        default: names,
        useSharedValue: (value) => ({ value }),
        useAnimatedStyle: (callback) => callback(),
        withRepeat: (x) => x,
        withTiming: (x) => x,
        Easing: { linear: (x) => x },
      };
    if (spec.includes("store/authStore") || spec === "../../auth") {
      return { useAuthStore: (selector) => selector(store) };
    }
    if (spec.includes("theme")) return actualTheme;
    return names;
  };
  const output = ts.transpileModule(
    fs.readFileSync(path.join(root, file), "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        jsx: ts.JsxEmit.React,
        esModuleInterop: true,
        target: ts.ScriptTarget.ES2020,
      },
    },
  ).outputText;
  const module = { exports: {} };
  vm.runInNewContext(
    output,
    {
      exports: module.exports,
      module,
      require: requireMock,
      setTimeout: (callback, ms) => {
        timeouts.push({ callback, ms });
        return timeouts.length;
      },
      clearTimeout() {},
      setInterval: (callback) => {
        intervals.push(callback);
        return intervals.length;
      },
      clearInterval() {},
    },
    { filename: file },
  );
  const render = () => {
    cursor = 0;
    return module.exports[exportName](props);
  };
  return {
    render,
    effects: () => {
      while (pending.length) pending.shift()();
    },
    timeout: (ms) =>
      timeouts.filter((x) => x.ms === ms).forEach((x) => x.callback()),
    tick: () => intervals.forEach((callback) => callback()),
  };
}
function all(tree, predicate) {
  if (Array.isArray(tree)) return tree.flatMap((x) => all(x, predicate));
  if (!tree || typeof tree !== "object") return [];
  return [...(predicate(tree) ? [tree] : []), ...all(tree.children, predicate)];
}
const one = (tree, type) => {
  const found = all(tree, (n) => n.type === type);
  assert.equal(found.length, 1, `Expected one ${type}`);
  return found[0];
};
const press = (tree, title) => {
  const found = all(tree, (n) => n.props.title === title);
  assert.equal(found.length, 1, `Missing button: ${title}`);
  found[0].props.onPress();
};
const calls = [];
const navigation = {
  navigate: (name, params) => calls.push({ name, params }),
  replace: (name) => calls.push({ name }),
  goBack() {},
};
const auth = "src/features/auth/screens/";
assert.ok(screen(auth+'SplashScreen.tsx','SplashScreen',{navigation}).render(),'Splash must load using the actual theme tokens');

// Register validation, then actual form -> registration OTP.
const register = screen(auth + "RegisterScreen.tsx", "RegisterScreen", {
  navigation,
});
press(register.render(), "Đăng ký");
assert.equal(calls.length, 0);
for (const [label, value] of Object.entries({
  "Họ và tên": "Nguyễn An",
  "Số điện thoại": "912345678",
  "Mật khẩu": "demo12345",
  "Xác nhận mật khẩu": "demo12345",
})) {
  const field = all(
    register.render(),
    (n) => n.type === "AppInput" && n.props.label === label,
  )[0];
  assert.ok(field, label);
  field.props.onChangeText(value);
}
press(register.render(), "Đăng ký");
assert.equal(calls.at(-1).name, "OtpVerification");
assert.equal(calls.at(-1).params.flow, "register");

for (const flow of ["register", "resetPassword"]) {
  const otp = screen(
    auth + "OtpVerificationScreen.tsx",
    "OtpVerificationScreen",
    {
      navigation,
      route: { params: { flow, phoneDisplay: "0912345678" } },
    },
  );
  const section = () => one(otp.render(), "OtpCodeSection").props;
  assert.equal(section().code, "");
  assert.equal(section().error, null);
  const before = calls.length;
  press(otp.render(), "Xác nhận");
  assert.equal(calls.length, before, "Incomplete OTP must not navigate");
  section().onChangeCode("582049");
  press(otp.render(), "Xác nhận");
  assert.equal(calls.length, before, "Invalid OTP must not navigate");
  for (const digit of "123456") section().onPressDigit(digit);
  assert.equal(
    section().code,
    "123456",
    "Typing after an error must replace the old code",
  );
  section().onPressBackspace();
  assert.equal(section().code, "12345");
  section().onPressDigit("6");
  press(otp.render(), "Xác nhận");
  assert.equal(
    calls.at(-1).name,
    flow === "register" ? "RegisterSuccess" : "CreateNewPassword",
  );
  section().onResend();
  assert.equal(section().code, "");
  assert.equal(section().secondsLeft, 45);
  section().onChangeCode("12a3456");
  assert.equal(section().code, "123456");
  const tree = otp.render();
  assert.equal(
    all(one(tree, "ScrollView"), (n) => n.props.title === "Xác nhận").length,
    0,
    "Confirm must remain outside the scroll area",
  );
}

// Actual keypad, paste input, delete, and clear callbacks.
let edited = "";
const keypad = screen(
  "src/features/auth/components/OtpCodeSection.tsx",
  "OtpCodeSection",
  {
    code: "",
    secondsLeft: 0,
    onChangeCode: (x) => {
      edited = x;
    },
    onPressDigit: (x) => {
      edited += x;
    },
    onPressBackspace: () => {
      edited = edited.slice(0, -1);
    },
    onResend() {},
  },
);
for (const digit of "123456") {
  all(
    keypad.render(),
    (n) => n.props.accessibilityLabel === `Nhập số ${digit}`,
  )[0].props.onPress();
}
assert.equal(edited, "123456");
one(keypad.render(), "TextInput").props.onChangeText("654321");
assert.equal(edited, "654321");
all(
  keypad.render(),
  (n) => n.props.accessibilityLabel === "Xóa chữ số cuối",
)[0].props.onPress();
assert.equal(edited, "65432");

const success = screen(
  auth + "RegisterSuccessScreen.tsx",
  "RegisterSuccessScreen",
  { navigation },
);
one(success.render(), "SuccessFeedbackView").props.onPressCta();
assert.equal(calls.at(-1).name, "RoleSelection");
success.effects();
success.timeout(3000);
assert.equal(calls.at(-1).name, "RoleSelection");

const store = {
  selectedRole: "individual",
  setRole(role) {
    store.selectedRole = role;
  },
};
for (const [index, role] of [
  "individual",
  "merchant",
  "charity_kitchen",
].entries()) {
  const roles = screen(
    auth + "RoleSelectionScreen.tsx",
    "RoleSelectionScreen",
    { navigation },
    store,
  );
  const cards = all(
    roles.render(),
    (n) => n.type === "Pressable" && n.props.onPress,
  );
  cards[index].props.onPress();
  assert.equal(store.selectedRole, role);
  press(roles.render(), "Tiếp tục");
  assert.equal(calls.at(-1).name, "ProfileSetup");
  const profile = screen(
    auth + "ProfileSetupScreen.tsx",
    "ProfileSetupScreen",
    { navigation },
    store,
  );
  press(profile.render(), "Hoàn tất hồ sơ");
  assert.equal(calls.at(-1).name, "Permissions");
}
const permissions = screen(
  auth + "PermissionsScreen.tsx",
  "PermissionsScreen",
  { navigation },
);
press(permissions.render(), "Cho phép truy cập");
assert.equal(calls.at(-1).name, "SetupProcessing");
const later = all(
  permissions.render(),
  (n) => n.type === "Pressable" && n.props.onPress,
).at(-1);
later.props.onPress();
assert.equal(calls.at(-1).name, "SetupProcessing");
let completed = false;
const setup = screen(
  auth + "SetupProcessingScreen.tsx",
  "SetupProcessingScreen",
  {},
  {
    completeSetup() {
      completed = true;
    },
  },
);
setup.render();
setup.effects();
for (let i = 0; i < 13; i++) setup.tick();
setup.render();
setup.effects();
setup.timeout(450);
assert.equal(completed, true);
const forgot = screen(
  auth + "ForgotPasswordScreen.tsx",
  "ForgotPasswordScreen",
  { navigation },
);
one(forgot.render(), "AppInput").props.onChangeText("demo@example.com");
press(forgot.render(), "Gửi mã OTP");
assert.equal(calls.at(-1).params.phoneDisplay, "demo@example.com");
assert.equal(calls.at(-1).params.flow, "resetPassword");
const reset = screen(
  auth + "CreateNewPasswordScreen.tsx",
  "CreateNewPasswordScreen",
  { navigation },
);
for (const field of all(reset.render(), (n) => n.type === "AppInput")) {
  field.props.onChangeText("demo12345");
}
press(reset.render(), "Xác nhận");
assert.equal(calls.at(-1).name, "ResetPasswordSuccess");
const resetSuccess = screen(
  auth + "ResetPasswordSuccessScreen.tsx",
  "ResetPasswordSuccessScreen",
  { navigation },
);
one(resetSuccess.render(), "SuccessFeedbackView").props.onPressCta();
assert.equal(calls.at(-1).name, "Login");
const guide = screen(
  "src/features/home/components/TooltipGuideModal.tsx",
  "TooltipGuideModal",
  {
    visible: true,
    onClose() {},
  },
);
assert.ok(
  all(
    guide.render(),
    (n) =>
      n.type === "Text" && n.children.includes("1. Thanh tìm kiếm & bộ lọc"),
  ).length,
);
console.log(
  "PASS: registration, OTP entry/error/retry/paste/resend, both OTP routes,",
);
console.log(
  "      role selection (3 roles), profiles, permissions/skip, setup completion,",
);
console.log("      password reset -> login, and guide starting from step 1.");
