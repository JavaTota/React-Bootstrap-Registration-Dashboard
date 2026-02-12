import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    agree: false,
  });

  // Hard-coded table data to simulate submissions (per instructions)
  const users = [
    { id: 1, firstName: "Ava", lastName: "Johnson", email: "ava@email.com" },
    { id: 2, firstName: "Noah", lastName: "Brown", email: "noah@email.com" },
    { id: 3, firstName: "Mia", lastName: "Davis", email: "mia@email.com" },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For this assignment we simulate only; no real submission required.
    alert("Form submitted (demo). Check required fields validation!");
  };

  return (
    <div id="home">
      {/* Part 4: Responsive Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">
            MyBootstrapPage
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto gap-lg-2">
              <li className="nav-item">
                <a className="nav-link active" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Part 3: Fluid Image Section */}
      <div className="container-fluid p-0">
        <img
          className="img-fluid w-100 hero-img"
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80"
          alt="Team working"
        />
      </div>

      {/* Main content container */}
      <div className="container my-5">
        {/* About section */}
        <section id="about" className="mb-5 text-center">
          <h1 className="fw-bold">Bootstrap + React Assignment</h1>
          <p className="text-muted mb-4">
            Form, table, images, buttons, and a responsive navbar — built with
            Bootstrap utilities and components.
          </p>

          {/* Circular image below main image */}
          <img
            className="rounded-circle shadow-sm avatar"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80"
            alt="Profile"
          />
        </section>

        {/* Part 1: Registration Form */}
        <section className="mb-5">
          <h2 className="h4 fw-bold mb-3">Registration Form</h2>

          <form className="needs-validation" onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              {/* First + Last side-by-side using grid */}
              <div className="col-md-6">
                <label className="form-label" htmlFor="firstName">
                  First Name
                </label>
                <input
                  id="firstName"
                  className="form-control"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  required
                />
                <div className="invalid-feedback">First name is required.</div>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="lastName">
                  Last Name
                </label>
                <input
                  id="lastName"
                  className="form-control"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  required
                />
                <div className="invalid-feedback">Last name is required.</div>
              </div>

              {/* Required email */}
              <div className="col-12">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  className="form-control"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                />
                <div className="invalid-feedback">Email is required.</div>
              </div>

              {/* Required password */}
              <div className="col-12">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  className="form-control"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  required
                />
                <div className="invalid-feedback">Password is required.</div>
              </div>

              {/* Terms checkbox */}
              <div className="col-12">
                <div className="form-check">
                  <input
                    id="agree"
                    className="form-check-input"
                    type="checkbox"
                    name="agree"
                    checked={form.agree}
                    onChange={handleChange}
                    required
                  />
                  <label className="form-check-label" htmlFor="agree">
                    I agree to the terms and conditions
                  </label>
                  <div className="invalid-feedback">
                    You must agree before submitting.
                  </div>
                </div>
              </div>

              {/* Submit btn-success */}
              <div className="col-12">
                <button className="btn btn-success" type="submit">
                  Submit
                </button>
              </div>
            </div>
          </form>

          <p className="text-muted mt-3 mb-0">
            Tip: Try submitting with empty Email/Password to see required
            validation.
          </p>
        </section>

        {/* Part 2: Table */}
        <section className="mb-5">
          <h2 className="h4 fw-bold mb-3">Registered Users (Sample Data)</h2>

          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">First</th>
                  <th scope="col">Last</th>
                  <th scope="col">Email</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <th scope="row">{u.id}</th>
                    <td>{u.firstName}</td>
                    <td>{u.lastName}</td>
                    <td>{u.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Part 3: Buttons with utilities */}
        <section className="mb-5">
          <h2 className="h4 fw-bold mb-3">Buttons</h2>

          <div className="d-flex gap-3 flex-wrap">
            {/* visible on all sizes */}
            <button className="btn btn-primary">Visible on all screens</button>

            {/* hidden on small screens */}
            <button className="btn btn-warning d-none d-md-block">
              Hidden on small screens
            </button>
          </div>
        </section>

        {/* Contact section */}
        <section id="contact" className="text-center py-4 border-top">
          <h2 className="h4 fw-bold">Contact</h2>
          <p className="text-muted mb-0">
            Add your info here (email/LinkedIn). This section exists for the
            navbar links.
          </p>
        </section>
      </div>

      <footer className="text-center py-4 bg-dark text-light">
        <small>Made with Bootstrap + React</small>
      </footer>
    </div>
  );
}

/**
 * Optional: If your instructor requires Bootstrap validation behavior (green/red outlines),
 * you can add a tiny script to apply "was-validated" on submit.
 * Ask me and I’ll plug it in cleanly.
 */
