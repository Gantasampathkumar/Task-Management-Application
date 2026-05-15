import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { Button, Input } from '../components/UI';
import { useAuth } from '../hooks/useAuth';

const AuthShell = ({ title, subtitle, children }) => (
  <div className="app-shell grid min-h-screen place-items-center px-4 py-10">
    <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <Link to="/" className="block text-center text-2xl font-black"><span className="text-teal-600">Task</span>Flow</Link>
      <h1 className="mt-6 text-2xl font-black">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  </div>
);

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ defaultValues: { email: '', password: '' } });

  const onSubmit = async (data) => {
    try {
      await login(data);
      toast.success('Welcome back');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <AuthShell title="Login" subtitle="Access your workspace and continue managing tasks.">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
        <Input label="Password" type="password" placeholder="Enter your password" error={errors.password?.message} {...register('password', { required: 'Password is required' })} />
        <Button className="w-full" size="lg" loading={isSubmitting}>Login</Button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">No account? <Link className="font-bold text-teal-600" to="/register">Create one</Link></p>
    </AuthShell>
  );
};

export const RegisterPage = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({ defaultValues: { name: '', email: '', password: '', confirmPassword: '' } });

  const onSubmit = async ({ confirmPassword, ...data }) => {
    try {
      await registerUser(data);
      toast.success('Account created');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <AuthShell title="Create account" subtitle="Register to start organizing your work in TaskFlow.">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Full name" placeholder="Alex Morgan" error={errors.name?.message} {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })} />
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
        <Input label="Password" type="password" placeholder="At least 6 characters" error={errors.password?.message} {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters' } })} />
        <Input label="Confirm password" type="password" placeholder="Repeat password" error={errors.confirmPassword?.message} {...register('confirmPassword', { validate: (value) => value === watch('password') || 'Passwords do not match' })} />
        <Button className="w-full" size="lg" loading={isSubmitting}>Create Account</Button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">Already registered? <Link className="font-bold text-teal-600" to="/login">Login</Link></p>
    </AuthShell>
  );
};
