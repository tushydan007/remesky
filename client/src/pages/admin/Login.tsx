import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Music, LogIn } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "sonner";
import { loginSchema, type LoginFormData } from "@/utils/validators";
import { useLoginMutation } from "@/store/api/authApi";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/utils/animations";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [loginApi, { isLoading }] = useLoginMutation();

  if (isAuthenticated) {
    navigate("/admin", { replace: true });
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await loginApi(data).unwrap();
      login(result.token, result.user);
      toast.success("Welcome back!");
      navigate("/admin");
    } catch (err: unknown) {
      const error = err as { data?: { non_field_errors?: string[] } };
      const messages = error.data?.non_field_errors?.join(", ");
      toast.error(messages || "Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center p-4">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary-600 rounded-full blur-[128px]"
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <motion.div variants={fadeInUp} className="text-center mb-8">
          <motion.div
            whileHover={{ rotate: 15 }}
            className="w-16 h-16 bg-linear-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <Music className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white font-heading">
            Admin Login
          </h1>
          <p className="text-surface-300 text-sm mt-1">
            Sign in to your dashboard
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          variants={fadeInUp}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="bg-surface-900/50 backdrop-blur-sm border border-surface-800 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <Input
            label="Username"
            placeholder="admin"
            error={errors.username?.message}
            {...register("username")}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full"
            size="lg"
          >
            <LogIn className="w-5 h-5" />
            Sign In
          </Button>
        </motion.form>

        <motion.p
          variants={fadeInUp}
          className="text-center text-sm text-surface-700 mt-6"
        >
          This area is restricted to DJ Remesky (admin) only.
        </motion.p>
      </motion.div>

      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: {
            background: "#1e1e22",
            border: "1px solid #3f3f46",
            color: "#fafafa",
          },
        }}
      />
    </div>
  );
}
