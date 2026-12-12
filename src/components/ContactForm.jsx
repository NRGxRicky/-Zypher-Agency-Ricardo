import React, { useState } from "react";

export default function ContactForm({ section, form }) {
  const title = section?.title || "Enviar mensaje";
  const description = section?.description || "Responderé en el plazo de un día hábil.";
  const fields = form?.fields || [];
  
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    console.log("Submitting form data:", formData);
    setSubmitted(true);
  };

  return (
    <section className="px-6 py-12 bg-background text-foreground">
      <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 md:p-12 shadow-sm">
        
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl text-foreground">
            {title}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {description}
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl bg-green-50 dark:bg-green-950/20 px-6 py-8 text-center border border-green-100 dark:border-green-950/20">
            <h3 className="text-lg font-semibold text-green-700 dark:text-green-400">✓ Mensaje enviado</h3>
            <p className="mt-2 text-sm text-green-600 dark:text-green-500">
              ¡Gracias por contactar! Revisaré los detalles de tu propuesta y te responderé en el plazo de un día hábil.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            {fields.map((field) => {
              const isHalf = field.span === "half";
              const colSpan = isHalf ? "md:col-span-1" : "md:col-span-2";
              
              return (
                <div key={field.name} className={`${colSpan} flex flex-col gap-1.5`}>
                  <label htmlFor={field.name} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                  
                  {field.type === "select" ? (
                    <select
                      id={field.name}
                      name={field.name}
                      required={field.required}
                      onChange={handleChange}
                      defaultValue=""
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-foreground focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Selecciona una opción...</option>
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : field.type === "textarea" || field.name === "message" ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={5}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none transition-colors resize-y"
                    />
                  ) : (
                    <input
                      type={field.type || "text"}
                      id={field.name}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none transition-colors"
                    />
                  )}
                </div>
              );
            })}

            <div className="md:col-span-2 mt-4">
              <button
                type="submit"
                className="w-full rounded-full bg-foreground text-background py-3.5 text-sm font-semibold hover:bg-foreground/90 transition-colors cursor-pointer"
              >
                {title}
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  );
}
