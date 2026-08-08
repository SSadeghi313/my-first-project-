document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');

  form.addEventListener('submit', function (event) {
    const username = document.querySelector('input[name="username"]').value.trim();
    const password = document.querySelector('input[name="password"]').value.trim();

    if (username.length < 3) {
      alert('نام کاربری باید حداقل ۳ حرف باشه!');
      event.preventDefault();
      return;
    }

    if (password.length < 4) {
      alert('رمز عبور باید حداقل ۴ حرف باشه!');
      event.preventDefault();
      return;
    }
  });
});
