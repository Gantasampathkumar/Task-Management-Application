import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, KanbanSquare, ShieldCheck, Zap } from 'lucide-react';

import { Navbar } from '../components/Layout';
import { Button, Card } from '../components/UI';

export const LandingPage = () => (
  <div className="app-shell">
    <Navbar />
    <main>
      <section className="container grid min-h-[calc(100vh-4rem)] items-center gap-10 py-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">Task management for focused teams</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black tracking-tight sm:text-6xl">TaskFlow</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Plan work, prioritize what matters, and keep every task moving with a secure full-stack dashboard.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/register"><Button size="lg">Start Free <ArrowRight size={18} /></Button></Link>
            <Link to="/login"><Button size="lg" variant="outline">Login</Button></Link>
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-3">
            {[
              ['Design new onboarding', 'In Progress', 'High'],
              ['Ship API documentation', 'Pending', 'Medium'],
              ['Review release checklist', 'Completed', 'Low'],
            ].map(([title, status, priority]) => (
              <div key={title} className="rounded-lg border border-slate-100 p-4 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <p className="font-bold">{title}</p>
                  <span className="rounded-full bg-teal-50 px-2 py-1 text-xs font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-200">{priority}</span>
                </div>
                <p className="mt-3 text-sm text-slate-500">{status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container grid gap-4 pb-12 md:grid-cols-3">
        {[
          { icon: ShieldCheck, title: 'Secure auth', text: 'JWT sessions and bcrypt password hashing protect every API route.' },
          { icon: KanbanSquare, title: 'Full CRUD', text: 'Create, filter, edit, delete, and track task status from any screen.' },
          { icon: Zap, title: 'Live ready', text: 'Socket.IO support keeps task changes synchronized in real time.' },
        ].map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <Icon className="text-teal-600" />
            <h2 className="mt-4 font-bold">{title}</h2>
            <p className="mt-2 text-sm text-slate-500">{text}</p>
          </Card>
        ))}
      </section>
    </main>
  </div>
);
