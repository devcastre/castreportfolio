"use client";

import { useState } from "react";
import PushButton from '@/components/PushButton'
import { div } from "three/tsl";


export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const res = await fetch("https://formspree.io/f/manyqljp", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="w-full flex justify-center items-center py-10">
        <div className="flex flex-col rounded-xl p-3 2xs:p-6 bg-(image:--form-color) shadow-[inset_-2px_2px_0_var(--hi-REDedge),inset_2px_-2px_0_var(--lo-REDedge),-11px_11px_22px_var(--blur-dark),11px_-11px_22px_var(--blur-light)]">

            <form id="form" onSubmit={handleSubmit} className="flex flex-col p-3 2xs:p-6 gap-12 min-w-3xs text-black text-sm">
              <input 
                type="text" 
                name="name" 
                placeholder="Name :" 
                autoComplete="off" 
                maxLength={50} 
                required
                className=" border-b-2 border-(--bg-color) outline-0 font-medium font-poppins p-0.5 2xs:py-1 min-w-56 w-full autofill:[transition:background-color_9999s_ease-in-out_0s] autofill:[-webkit-text-fill-color:#fff]" 
              />
              <input 
                type="email" 
                name="email" 
                placeholder="Email :" 
                autoComplete="off" 
                maxLength={50} 
                required
                className=" border-b-2 border-(--bg-color) outline-0 font-medium font-poppins p-0.5 2xs:py-1 min-w-56 w-full autofill:[transition:background-color_9999s_ease-in-out_0s] autofill:[-webkit-text-fill-color:#fff]" 
              />
              <textarea 
                rows={5} 
                name="message" 
                id="message" 
                placeholder="Input your message ..." 
                required 
                className=" border-b-2 border-(--bg-color) outline-0 font-medium font-poppins py-1 autofill:[transition:background-color_9999s_ease-in-out_0s] autofill:[-webkit-text-fill-color:#fff]"
              />
              <PushButton id="submitbtn" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "SENDING..." : "SUBMIT"}
              </PushButton>

              {status === "success" && <p role="status" className="text-green-500">Thanks! Your message has been sent.</p>}
              {status === "error" && <p role="alert" className="text-amber-200">Something went wrong. Please try again.</p>}
            </form>

        </div>
      
    </div>
  );
}