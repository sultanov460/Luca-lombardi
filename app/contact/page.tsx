"use client";
import Image from "next/image";
import { ContactFormData, contactSchema } from "@/schemas/contact";
import axios from "axios";
import { ChangeEvent, FormEvent, useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import z from "zod";

interface ErrorsState {
  email: string | null;
  name: string | null;
  message: string | null;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<ErrorsState>({
    name: null,
    email: null,
    message: null,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    setErrors({ ...errors, [e.target.name]: null });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const result = contactSchema.safeParse(formData);

    if (!result.success) {
      const flattened = z.flattenError(result.error);

      const fieldErrors = flattened.fieldErrors;

      setErrors({
        name: fieldErrors.name?.[0] || null,
        email: fieldErrors.email?.[0] || null,
        message: fieldErrors.message?.[0] || null,
      });

      return;
    }

    const validatedData = result.data;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      await axios.post("/api/contact", validatedData);

      setSuccessMessage("Your message has been sent successfully!");
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });

      setTimeout(() => {
        setSuccessMessage(null);
      }, 3000);
    } catch (error) {
      console.log(error);
      setErrorMessage("Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <div className="grid lg:grid-cols-2">
      <div className="relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-ink p-6 py-10 text-white md:p-12">
        <Image
          src="/women/turtleneck-sweater.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="unveil object-cover object-[50%_10%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-transparent" />
        <div className="relative">
          <h1 className="display text-5xl md:text-8xl">Write to us</h1>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed">
            Questions about a size, an order or a return? Leave a message and we
            will reply by email.
          </p>
          <p className="mt-8 flex flex-col items-start gap-3 text-lg">
            <a className="link" href="tel:+17733036006">
              +1 (773) 303-6006
            </a>
            <a className="link" href="mailto:info@lombardi.com">
              info@lombardi.com
            </a>
          </p>
        </div>
      </div>
      <div className="gutter flex items-center py-14 lg:py-20">
        <form
          onSubmit={handleSubmit}
          className="rise grid w-full grid-cols-2 gap-5"
        >
          <div className="flex flex-col relative col-span-2 lg:col-span-1">
            <input
              type="text"
              className="field"
              placeholder="Name"
              aria-label="Name"
              value={formData.name}
              onChange={handleChange}
              name="name"
            />
            {errors.name && (
              <span className="mt-1.5 text-wine">{errors.name}</span>
            )}
          </div>
          <div className="col-span-2 lg:col-span-1">
            <PhoneInput
              onlyCountries={["az"]}
              country={"az"}
              value={formData.phone}
              onChange={(value) =>
                setFormData({ ...formData, phone: `+${value}` })
              }
              placeholder="Phone"
            />
          </div>

          <div className="flex flex-col relative col-span-2">
            <input
              type="email"
              className="field"
              placeholder="Email"
              aria-label="Email"
              value={formData.email}
              onChange={handleChange}
              name="email"
            />
            {errors.email && (
              <span className="mt-1.5 text-wine">{errors.email}</span>
            )}
          </div>
          <div className="flex flex-col gap-1 col-span-2">
            <textarea
              value={formData.message}
              className="field h-60 resize-none"
              onChange={handleChange}
              placeholder="Message"
              aria-label="Message"
              name="message"
            ></textarea>
            {errors.message && (
              <span className="mt-1.5 text-wine">{errors.message}</span>
            )}
          </div>
          {successMessage && (
            <p className="col-span-2 border-l-3 border-ink bg-mist px-4 py-3">
              {successMessage}
            </p>
          )}
          {errorMessage && (
            <p className="alert-error col-span-2">{errorMessage}</p>
          )}
          <button disabled={isLoading} className="btn col-span-2">
            {isLoading ? "Sending" : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
}
