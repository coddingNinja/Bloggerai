export const metadata = {
  title: 'Contact',
  description: 'Get in touch with the AI Tools Rev team.',
};

export default function ContactPage() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-center mb-8">Contact Us</h1>
        <div className="prose prose-lg prose-slate mx-auto text-center">
          <p>Have a question, feedback, or a tool you want us to review? We would love to hear from you.</p>
          <p className="mt-8 font-semibold">Email us at: <a href="mailto:hello@aitoolsrev.example.com" className="text-brand-600 hover:text-brand-500">hello@aitoolsrev.example.com</a></p>
        </div>
      </div>
    </div>
  );
}
