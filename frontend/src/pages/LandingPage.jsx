export default function LandingPage() {
    return (
        <>
        <body class="antialiased text-gray-800">

            <header class="bg-white shadow-sm">
                <div class="container mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
                <a href="#" class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-indigo-500 to-sky-400 rounded-lg flex items-center justify-center text-white font-semibold">PR</div>
                    <div>
                    <h1 class="text-lg font-semibold">PRISM SIS</h1>
                    <p class="text-xs text-gray-500 -mt-1">School Management SaaS</p>
                    </div>
                </a>

                <nav class="hidden md:flex items-center gap-6 text-sm">
                    <a href="#about" class="hover:text-indigo-600">About</a>
                    <a href="#pricing" class="hover:text-indigo-600">Pricing</a>
                    <a href="#team" class="hover:text-indigo-600">Team</a>
                    <a href="#contact" class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-500">Get Started</a>
                </nav>

                <div class="md:hidden">
                    <button id="mobile-menu-btn" class="p-2 rounded-md hover:bg-gray-100">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 6h16M4 12h16M4 18h16"/>
                    </svg>
                    </button>
                </div>
                </div>

                <div id="mobile-menu" class="hidden md:hidden border-t">
                <div class="px-6 py-4 flex flex-col gap-3">
                    <a href="#about" class="block">About</a>
                    <a href="#pricing" class="block">Pricing</a>
                    <a href="#team" class="block">Team</a>
                    <a href="#contact" class="block px-4 py-2 bg-indigo-600 text-white rounded-md text-center">Get Started</a>
                </div>
                </div>
            </header>

            <main class="hero-bg">
                <section class="container mx-auto px-6 lg:px-12 py-16 lg:py-24">
                <div class="grid lg:grid-cols-2 gap-10 items-center">
                    <div>
                    <h2 class="text-4xl lg:text-5xl font-bold leading-tight">A better way to run your school — secure, DepEd-compliant, cloud-ready.</h2>
                    <p class="mt-4 text-gray-600 max-w-xl">PRISM SIS handles enrollment, grades, attendance, SF form exports, and parent access — built for Philippine schools and ready for SaaS scale.</p>

                    <div class="mt-8 flex flex-wrap gap-3">
                        <a href="#pricing" class="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-500">
                        Start free trial
                        </a>
                        <a href="#about" class="inline-flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-md hover:bg-gray-50">
                        Learn more
                        </a>
                    </div>

                    <div class="mt-8 grid grid-cols-3 gap-4 max-w-md">
                        <div class="p-4 bg-white rounded-lg shadow-sm text-center">
                        <div class="text-2xl font-semibold">14</div>
                        <div class="text-xs text-gray-500">DepEd SFs supported</div>
                        </div>
                        <div class="p-4 bg-white rounded-lg shadow-sm text-center">
                        <div class="text-2xl font-semibold">99.9%</div>
                        <div class="text-xs text-gray-500">Uptime SLA</div>
                        </div>
                        <div class="p-4 bg-white rounded-lg shadow-sm text-center">
                        <div class="text-2xl font-semibold">SaaS</div>
                        <div class="text-xs text-gray-500">Multi-tenant ready</div>
                        </div>
                    </div>
                    </div>

                    <div class="relative">
                    <div class="rounded-xl shadow-lg overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=0e4d9a4b9f4d68268c0971f3b2c9da12" alt="dashboard" class="w-full aspect-video object-cover"/>
                    </div>
                    <div class="absolute -bottom-6 left-6 bg-white rounded-lg p-4 shadow flex items-center gap-3">
                        <img src="https://i.pravatar.cc/48?img=5" alt="avatar" class="w-10 h-10 rounded-full"/>
                        <div>
                        <div class="text-sm font-semibold">Rose Ann Mendoza</div>
                        <div class="text-xs text-gray-500">Teacher • Prism National High</div>
                        </div>
                    </div>
                    </div>
                </div>
                </section>
            </main>
            <section id="about" class="container mx-auto px-6 lg:px-12 py-16">
                <div class="max-w-4xl mx-auto text-center">
                <h3 class="text-2xl font-bold">About PRISM SIS</h3>
                <p class="mt-4 text-gray-600">PRISM SIS is built to simplify school operations. Capture Learner Reference Numbers (LRN), generate DepEd-standard SF reports, manage enrollment, attendance, and grades — and give parents a secure portal to follow their child’s progress.</p>
                </div>

                <div class="mt-12 grid md:grid-cols-3 gap-6">
                <div class="p-6 bg-white rounded-lg shadow-sm">
                    <h4 class="font-semibold">DepEd Compliance</h4>
                    <p class="mt-2 text-sm text-gray-500">SF forms (1-14) support, SF5/SF9 report generation, and LIS-ready exports.</p>
                </div>
                <div class="p-6 bg-white rounded-lg shadow-sm">
                    <h4 class="font-semibold">Multi-Tenant SaaS</h4>
                    <p class="mt-2 text-sm text-gray-500">Onboard multiple schools, each with its own admins, teachers, and data isolation.</p>
                </div>
                <div class="p-6 bg-white rounded-lg shadow-sm">
                    <h4 class="font-semibold">Secure & Scalable</h4>
                    <p class="mt-2 text-sm text-gray-500">Encrypted passwords, role-based access, daily backups, and cloud storage for documents.</p>
                </div>
                </div>
            </section>

            <section id="pricing" class="bg-gray-50 py-16">
                <div class="container mx-auto px-6 lg:px-12">
                <div class="text-center max-w-2xl mx-auto">
                    <h3 class="text-2xl font-bold">Simple pricing that grows with you</h3>
                    <p class="mt-3 text-gray-600">Start free and upgrade when you're ready — per-student pricing, annual discounts, and custom Enterprise plans available.</p>
                </div>

                <div class="mt-10 grid md:grid-cols-3 gap-6">
                    {/* FREE */}
                    <div class="p-6 border rounded-lg text-center bg-white">
                    <div class="text-sm font-semibold text-indigo-600">FREE</div>
                    <div class="mt-4 text-4xl font-bold">₱0</div>
                    <div class="text-sm text-gray-500">per month</div>
                    <ul class="mt-6 text-left space-y-2 text-gray-600">
                        <li>✔ Up to 100 students</li>
                        <li>✔ Basic attendance & grades</li>
                        <li>✔ Parent portal (limited)</li>
                        <li>✖ SF PDF exports (disabled)</li>
                    </ul>
                    <a href="#contact" class="mt-6 inline-block px-6 py-2 bg-indigo-50 text-indigo-700 rounded-md">Start Free</a>
                    </div>

                    {/* <!-- Pro --> */}
                    <div class="p-6 border-2 border-indigo-600 rounded-lg text-center bg-white shadow-lg transform hover:-translate-y-1 transition">
                    <div class="text-sm font-semibold text-indigo-600">STANDARD</div>
                    <div class="mt-4 text-4xl font-bold">₱2,999</div>
                    <div class="text-sm text-gray-500">per month (up to 1000 students)</div>
                    <ul class="mt-6 text-left space-y-2 text-gray-600">
                        <li>✔ All Free features</li>
                        <li>✔ SF1 - SF14 PDF exports</li>
                        <li>✔ Multi-user roles & alerts</li>
                        <li>✔ Priority support</li>
                    </ul>
                    <a href="#contact" class="mt-6 inline-block px-6 py-2 bg-indigo-600 text-white rounded-md">Get Started</a>
                    </div>

                    {/* <!-- Enterprise --> */}
                    <div class="p-6 border rounded-lg text-center bg-white">
                    <div class="text-sm font-semibold text-indigo-600">PREMIUM</div>
                    <div class="mt-4 text-4xl font-bold">Custom</div>
                    <div class="text-sm text-gray-500">contact us</div>
                    <ul class="mt-6 text-left space-y-2 text-gray-600">
                        <li>✔ Dedicated DB & backups</li>
                        <li>✔ Custom integrations (LMS, HR)</li>
                        <li>✔ SLA & priority onboarding</li>
                        <li>✔ Custom pricing</li>
                    </ul>
                    <a href="#contact" class="mt-6 inline-block px-6 py-2 border border-indigo-600 text-indigo-600 rounded-md">Contact Sales</a>
                    </div>
                </div>
                </div>
            </section>

            {/* <!-- TEAM --> */}
            <section id="team" class="container mx-auto px-6 lg:px-12 py-16">
                <div class="text-center">
                <h3 class="text-2xl font-bold">Meet the team</h3>
                <p class="mt-3 text-gray-600 max-w-2xl mx-auto">Small, focused team building PRISM for Philippine private schools.</p>
                </div>

                <div class="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {/* <!-- Team member --> */}
                <div class="bg-white p-6 rounded-lg shadow-sm text-center">
                    <img src="../assets/img/kristel.jpg" alt="avatar" class="mx-auto w-24 h-24 rounded-full"/>
                    <div class="mt-4 font-semibold">Kristel R. Mercene</div>
                    <div class="text-sm text-gray-500">Researcher</div>
                    <p class="mt-3 text-sm text-gray-600">Marinduque State University</p>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-sm text-center">
                    <img src="../assets/img/maica.jpg" alt="avatar" class="mx-auto w-24 h-24 rounded-full"/>
                    <div class="mt-4 font-semibold">Mica Joy Tan</div>
                    <div class="text-sm text-gray-500">Researcher</div>
                    <p class="mt-3 text-sm text-gray-600">Marinduque State University</p>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-sm text-center">
                    <img src="../assets/img/vien.jpg" alt="avatar" class="mx-auto w-24 h-24 rounded-full"/>
                    <div class="mt-4 font-semibold">Jemharie Vien F. Geronaga</div>
                    <div class="text-sm text-gray-500">Researcher</div>
                    <p class="mt-3 text-sm text-gray-600">Marinduque State University</p>
                </div>
                </div>
            </section>

            {/* <!-- CTA + Footer --> */}
            <section id="contact" class="bg-indigo-600 text-white py-12">
                <div class="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h4 class="text-lg font-semibold">Ready to get started?</h4>
                    <p class="text-sm mt-1 opacity-90">Start a free trial and import your students in minutes.</p>
                </div>
                <div class="flex gap-3">
                    <a href="#" class="px-6 py-3 bg-white text-indigo-600 rounded-md font-semibold">Start free trial</a>
                    <a href="#" class="px-6 py-3 border border-white rounded-md">Contact sales</a>
                </div>
                </div>
            </section>

            <footer class="bg-white border-t">
                <div class="container mx-auto px-6 lg:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-600">
                <div>© <span id="year"></span> PRISM SIS — All rights reserved.</div>
                <div class="flex gap-6">
                    <a href="#" class="hover:text-indigo-600">Privacy</a>
                    <a href="#" class="hover:text-indigo-600">Terms</a>
                    <a href="#" class="hover:text-indigo-600">Support</a>
                </div>
                </div>
            </footer>
            </body>
        </>
    );
    // <script>
    //     // mobile menu toggle
    //     const btn = document.getElementById('mobile-menu-btn');
    //     const menu = document.getElementById('mobile-menu');
    //     btn?.addEventListener('click', () => menu.classList.toggle('hidden'));

    //     // set year
    //     document.getElementById('year').textContent = new Date().getFullYear();
    // </script>
};
