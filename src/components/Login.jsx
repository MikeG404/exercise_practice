import Input from "./Input";
import { useState } from "react";

function Login() {
  const [valuesInput, setvaluesInput] = useState({
    email: '',
    password: ''
  });
  const [errors, seterrors] = useState({});

  function onChange(e) {
    setvaluesInput({
      ...valuesInput,
      [e.target.name]: e.target.value
    });
  }

  // ✅ Nouveau : validation au blur, champ par champ
  function onBlur(e) {
    const { name, value } = e.target;
    const fieldError = validateField(name, value);
    seterrors((prev) => ({ ...prev, [name]: fieldError }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    validateForm();
  }

  // ✅ Helper de validation champ par champ (utilisé par onBlur + submit)
  function validateField(name, value) {
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === 'email') {
      if (!value) return "Email is required!";
      if (!EMAIL_RE.test(value)) return "This field must be an email";
      return undefined;
    }

    if (name === 'password') {
      if (!value) return "Password is required!";
      if (value.length < 8) return "Password must has 8 or more characters";
      return undefined;
    }

    return undefined;
  }

  function validateForm() {
    const newErrors = {};
    newErrors.email = validateField('email', valuesInput.email);
    newErrors.password = validateField('password', valuesInput.password);
    seterrors(newErrors);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input 
        label="email" 
        type="email" 
        name="email" 
        placeholder="Enter your email"
        value={valuesInput.email}
        onChange={onChange}
        onBlur={onBlur}        // 👈 ajout
      />
      {errors.email && <span style={{color: 'red'}}>{errors.email}</span>}

      <Input 
        label="password" 
        type="password" 
        name="password" 
        placeholder="Password"
        value={valuesInput.password}
        onChange={onChange}
        onBlur={onBlur}        // 👈 ajout
      />
      {errors.password && <span style={{color: 'red'}}>{errors.password}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}

export default Login;
