import React from 'react';
import { CheckCircle2, Server, Database, Layout, Shield } from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from '../utils/constants';

const About = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{APP_NAME}</h2>
            <p className="text-sm font-medium text-indigo-600">{APP_TAGLINE}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Organizations, hostels, corporate offices, and residential communities
          often manage maintenance complaints through scattered phone calls and
          informal chat messages. This leads to lost complaints, delayed
          resolutions, and zero accountability. <strong>ResolveIt</strong>{' '}
          provides a centralized, full-stack maintenance tracking platform where
          every issue is logged, categorized, prioritized, and tracked to
          resolution.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Layout className="h-4 w-4 text-indigo-600" />
              Frontend Stack
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              React 18, Vite, Tailwind CSS, React Router DOM v6, Axios, and
              Lucide Icons. Deployed on Vercel with SPA routing support.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Server className="h-4 w-4 text-indigo-600" />
              Backend Architecture
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Node.js & Express REST API adapted for Vercel Serverless Functions
              with centralized error handling and strict input validation.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Database className="h-4 w-4 text-indigo-600" />
              Database Layer
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              MongoDB Atlas & Mongoose ODM with compound indexing, `$facet`
              aggregation pipelines, and serverless connection caching.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Shield className="h-4 w-4 text-indigo-600" />
              Security & Quality
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Protected with Helmet HTTP headers, origin-restricted CORS, JSON
              body limits, regex escaping, and schema-level enum validation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;