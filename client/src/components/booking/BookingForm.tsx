import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { bookingSchema, type BookingFormData } from "@/utils/validators";
import {
  useCreateBookingMutation,
  useGetEventTypesQuery,
} from "@/store/api/bookingApi";
import { Input, Textarea, Select } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { useState } from "react";

interface BookingFormProps {
  selectedDate: string;
}

export default function BookingForm({ selectedDate }: BookingFormProps) {
  const [createBooking, { isLoading }] = useCreateBookingMutation();
  const { data: eventTypes = [] } = useGetEventTypesQuery();
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      client_name: "",
      client_email: "",
      client_phone: "",
      event_type: "wedding" as const,
      event_date: selectedDate,
      event_end_date: "",
      event_time: "",
      event_location: "",
      event_description: "",
      expected_guests: 50,
      budget: "",
    },
  });

  // Sync selectedDate from calendar
  if (selectedDate && selectedDate !== "") {
    setValue("event_date", selectedDate);
  }

  const onSubmit = async (data: Record<string, unknown>) => {
    const formData = data as BookingFormData;
    try {
      await createBooking({
        client_name: formData.client_name,
        client_email: formData.client_email,
        client_phone: formData.client_phone,
        event_type: formData.event_type,
        event_date: formData.event_date,
        event_end_date: formData.event_end_date || undefined,
        event_time: formData.event_time || undefined,
        event_location: formData.event_location,
        event_description: formData.event_description || undefined,
        expected_guests: formData.expected_guests,
        budget: formData.budget || undefined,
      }).unwrap();
      setIsSuccess(true);
      toast.success(
        "Booking submitted successfully! DJ Remesky will contact you soon.",
      );
      reset();
    } catch (err: unknown) {
      const error = err as { data?: Record<string, string | string[]> };
      if (error.data) {
        const messages = Object.values(error.data).flat().join(", ");
        toast.error(messages || "Failed to submit booking. Please try again.");
      } else {
        toast.error("Failed to submit booking. Please try again.");
      }
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-surface-900/50 backdrop-blur-sm border border-surface-800 rounded-2xl p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Booking Submitted!
        </h3>
        <p className="text-surface-300 mb-6">
          Thank you for your booking. DJ Remesky has been notified and will
          reach out to you shortly to confirm the details.
        </p>
        <Button onClick={() => setIsSuccess(false)} variant="outline">
          Make Another Booking
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="bg-surface-900/50 backdrop-blur-sm border border-surface-800 rounded-2xl p-5 sm:p-8 space-y-6"
    >
      <motion.h3
        variants={fadeInUp}
        className="text-xl font-bold text-white mb-2"
      >
        Book DJ Remesky
      </motion.h3>
      <motion.p variants={fadeInUp} className="text-sm text-surface-300 mb-6">
        Fill in your details below. No account needed — just book and we&apos;ll
        reach out!
      </motion.p>

      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <Input
          label="Full Name *"
          placeholder="John Doe"
          error={errors.client_name?.message}
          {...register("client_name")}
        />
        <Input
          label="Email Address *"
          type="email"
          placeholder="john@example.com"
          error={errors.client_email?.message}
          {...register("client_email")}
        />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <Input
          label="Phone Number *"
          type="tel"
          placeholder="+2348012345678"
          error={errors.client_phone?.message}
          {...register("client_phone")}
        />
        <Select
          label="Event Type *"
          options={eventTypes.map((t) => ({ value: t.value, label: t.label }))}
          error={errors.event_type?.message}
          {...register("event_type")}
        />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <Input
          label="Event Date *"
          type="date"
          error={errors.event_date?.message}
          {...register("event_date")}
        />
        <Input
          label="End Date (optional)"
          type="date"
          error={errors.event_end_date?.message}
          {...register("event_end_date")}
        />
        <Input
          label="Event Time"
          type="time"
          error={errors.event_time?.message}
          {...register("event_time")}
        />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <Input
          label="Event Location *"
          placeholder="Eko Hotels, Victoria Island, Lagos"
          error={errors.event_location?.message}
          {...register("event_location")}
        />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <Input
          label="Expected Guests"
          type="number"
          placeholder="100"
          error={errors.expected_guests?.message}
          {...register("expected_guests")}
        />
        <Input
          label="Budget Range"
          placeholder="e.g., ₦500,000 - ₦1,000,000"
          error={errors.budget?.message}
          {...register("budget")}
        />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <Textarea
          label="Event Description"
          placeholder="Tell us about your event — theme, special requests, etc."
          error={errors.event_description?.message}
          {...register("event_description")}
        />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <Button
          type="submit"
          isLoading={isLoading}
          className="w-full"
          size="lg"
        >
          <Send className="w-5 h-5" />
          Submit Booking
        </Button>
      </motion.div>
    </motion.form>
  );
}
