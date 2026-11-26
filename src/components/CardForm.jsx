
function CardForm({ form, setForm, onSubmit }) {
  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "phone"
          ? value.replace(/[^0-9]/g, "")
          : value
    });
  }

  return (
    <form className="form-panel" onSubmit={onSubmit}>
      <h3>Your information</h3>
      <p className="form-subtitle">
        Fill in the details you want on your card.
      </p>

      <label>Full name *</label>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="e.g. Alex Morgan"
        required
      />

      <label>Phone number *</label>
      <input
        name="phone"
        type="tel"
        inputMode="numeric"
        value={form.phone}
        onChange={handleChange}
        placeholder="e.g. 9876543210"
        required
      />

      <label>Email address</label>
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="e.g. alex@example.com"
      />

      <label>Job title</label>
      <input
        name="role"
        value={form.role}
        onChange={handleChange}
        placeholder="e.g. Software Developer"
      />

      <label>Company name</label>
      <input
        name="company"
        value={form.company}
        onChange={handleChange}
        placeholder="e.g. Studio North"
      />

      <button type="submit" className="generate-btn">
        Generate my card <span>→</span>
      </button>
    </form>
  );
}

export default CardForm;
