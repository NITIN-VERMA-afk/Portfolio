"use client";
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { SITE_CONFIG } from "@/lib/config";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters" }),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const contactDetails = [
  { icon: FaPhoneAlt, label: "Phone", value: SITE_CONFIG.personal.phone },
  { icon: FaEnvelope, label: "Email", value: SITE_CONFIG.personal.email },
  { icon: FaMapMarkerAlt, label: "Location", value: SITE_CONFIG.personal.location },
];

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to send message");

      toast({
        title: "Message Sent",
        description: "We've received your message and will get back to you soon.",
      });
      reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 bg-slate-950 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-white mb-8 sm:mb-12">
          Get in Touch
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="w-full min-w-0">
            <div className="bg-slate-900 rounded-xl shadow-lg p-6 sm:p-8 h-full">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-6 break-words">Contact Information</h3>
              <p className="text-white mb-8 text-sm sm:text-base break-words">
                I&apos;m here to assist you with your web development needs. Whether you&apos;re looking to create a new website, enhance an existing one, or bring a unique project to life — let&apos;s discuss how we can work together.
              </p>
              <ul className="space-y-6">
                {contactDetails.map(({ icon: Icon, label, value }, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-blue-100 rounded-full flex items-center justify-center">
                      <Icon className="text-blue-500 text-lg sm:text-xl" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-white">{label}</p>
                      <p className="font-medium text-white text-sm sm:text-base break-all">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-full min-w-0">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-900 rounded-xl shadow-lg p-6 sm:p-8 space-y-4 h-full">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 break-words">Send a Message</h3>

              {[
                { name: "name", label: "Your Name", type: "text" },
                { name: "email", label: "Your Email", type: "email" },
                { name: "subject", label: "Subject", type: "text" },
              ].map((field) => (
                <div key={field.name} className="w-full">
                  <Input
                    {...register(field.name as keyof ContactFormValues)}
                    className="w-full text-white placeholder:text-gray-300 bg-slate-800 border border-slate-700 focus:ring-2 focus:ring-white"
                    type={field.type}
                    placeholder={field.label}
                  />
                  {errors[field.name as keyof ContactFormValues] && (
                    <p className="text-red-300 text-sm mt-1">
                      {errors[field.name as keyof ContactFormValues]?.message}
                    </p>
                  )}
                </div>
              ))}

              <div className="w-full">
                <Textarea
                  {...register("message")}
                  className="w-full text-white placeholder:text-gray-300 bg-slate-800 border border-slate-700 focus:ring-2 focus:ring-white"
                  placeholder="Your Message"
                  rows={4}
                />
                {errors.message && (
                  <p className="text-red-300 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white transition-colors"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
