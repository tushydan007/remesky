import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import { toast } from "sonner";
import { contactSchema, type ContactFormData } from "@/utils/validators";
import {
  pageTransition,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from "@/utils/animations";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

const contactInfo = [
  { icon: Mail, label: "Email", value: "bookings@remesky.com" },
  { icon: Phone, label: "Phone", value: "+234 803 749 2974" },
  { icon: MapPin, label: "Location", value: "FCT Abuja, Nigeria" },
  { icon: Clock, label: "Available", value: "Mon - Sun, 9AM - 11PM" },
];

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    // Simulate sending - in production, connect to a backend endpoint
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Message sent! We'll get back to you shortly.");
    reset();
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-primary-950/40 to-surface-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Contact Us"
            title="Get In Touch"
            subtitle="Have questions? Want to discuss your event? Reach out and let's make it happen."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-24 pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Info */}
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Let&apos;s Talk
                </h3>
                <p className="text-surface-300 leading-relaxed">
                  Whether you have a question about pricing, availability, or
                  just want to say hello — we&apos;d love to hear from you.
                </p>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {contactInfo.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={fadeInUp}
                    className="flex items-center gap-4 p-4 bg-surface-900/50 border border-surface-800 rounded-xl"
                  >
                    <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-xs text-surface-400 font-medium">
                        {item.label}
                      </p>
                      <p className="text-sm text-white font-medium">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="bg-surface-900/50 backdrop-blur-sm border border-surface-800 rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name *"
                    placeholder="John Doe"
                    error={errors.name?.message}
                    {...register("name")}
                  />
                  <Input
                    label="Email Address *"
                    type="email"
                    placeholder="john@example.com"
                    error={errors.email?.message}
                    {...register("email")}
                  />
                </div>

                <Input
                  label="Subject *"
                  placeholder="Inquiry about DJ services"
                  error={errors.subject?.message}
                  {...register("subject")}
                />

                <Textarea
                  label="Message *"
                  placeholder="Tell us about your event or ask us anything..."
                  error={errors.message?.message}
                  {...register("message")}
                />

                <Button
                  type="submit"
                  isLoading={isSubmitting}
                  className="w-full"
                  size="lg"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
