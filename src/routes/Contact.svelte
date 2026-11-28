<script lang="ts">
  import { magnetic, reveal } from "$lib/actions/motion";

  let email = $state("");
  let idea = $state("");
  let copiedField = $state<"email" | "phone" | null>(null);

  function sendEmail(e: SubmitEvent) {
    e.preventDefault();
    const subject = encodeURIComponent("Portfolio Inquiry / New Idea");
    const body = encodeURIComponent(
      `Sender Email: ${email}\n\nProject/Idea Description:\n${idea}`
    );
    window.location.href = `mailto:onujoshua@outlook.com?subject=${subject}&body=${body}`;
  }

  async function copyText(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      copiedField = field;
      setTimeout(() => {
        if (copiedField === field) copiedField = null;
      }, 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  }
</script>

<section id="contact" class="relative py-24 md:py-36">
  <div class="mx-auto max-w-7xl px-6 md:px-12">
    <div use:reveal class="grid grid-cols-1 gap-14 lg:grid-cols-12">
      <!-- Left Editorial CTA -->
      <div class="flex flex-col justify-between lg:col-span-6">
        <div>
          <div class="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#3b82f6] uppercase">
            <span>05</span>
            <span class="h-px w-6 bg-[#3b82f6]"></span>
            <span>Get in Touch</span>
          </div>

          <h2 class="mt-5 font-sans text-4xl leading-[1.02] font-bold tracking-tight text-[#f4f2ed] md:text-6xl">
            Have a vision?
            <br />
            <span class="text-[#3b82f6]">
              Let&rsquo;s build
            </span>
            it together.
          </h2>
        </div>

        <div class="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8">
          <div class="flex flex-wrap items-center gap-3">
            <a
              href="mailto:onujoshua@outlook.com"
              class="text-lg font-medium text-slate-200 transition-colors hover:text-[#3b82f6] md:text-xl"
            >
              onujoshua@outlook.com
            </a>
            <button
              type="button"
              onclick={() => copyText("onujoshua@outlook.com", "email")}
              class="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] tracking-widest text-slate-400 uppercase transition-colors hover:border-[#3b82f6] hover:text-white"
            >
              {copiedField === "email" ? "Copied" : "Copy"}
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <a
              href="tel:+2348086670477"
              class="text-lg font-medium text-slate-200 transition-colors hover:text-[#3b82f6] md:text-xl"
            >
              +234 808 667 0477
            </a>
            <button
              type="button"
              onclick={() => copyText("+2348086670477", "phone")}
              class="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] tracking-widest text-slate-400 uppercase transition-colors hover:border-[#3b82f6] hover:text-white"
            >
              {copiedField === "phone" ? "Copied" : "Copy"}
            </button>
          </div>

          <span class="font-mono text-xs tracking-[0.16em] text-slate-500 uppercase">
            Lugbe, FCT &middot; Abuja, Nigeria
          </span>
        </div>
      </div>

      <!-- Right Inquiry Form -->
      <form
        onsubmit={sendEmail}
        class="flex flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-[#0d1017]/80 p-8 backdrop-blur-xl lg:col-span-6"
      >
        <div class="flex flex-col gap-7">
          <div>
            <label
              for="contact-email"
              class="block font-mono text-xs tracking-[0.18em] text-slate-400 uppercase"
            >
              Your Email
            </label>
            <input
              id="contact-email"
              bind:value={email}
              type="email"
              required
              placeholder="name@company.com"
              class="mt-3 w-full border-b border-white/15 bg-transparent pb-3 text-lg text-[#f4f2ed] placeholder-slate-600 transition-colors duration-300 focus:border-[#3b82f6] focus:outline-none"
            />
          </div>

          <div>
            <label
              for="contact-idea"
              class="block font-mono text-xs tracking-[0.18em] text-slate-400 uppercase"
            >
              Project Brief
            </label>
            <textarea
              id="contact-idea"
              bind:value={idea}
              rows={3}
              required
              placeholder="Share your project idea, timeline, or engineering challenge&hellip;"
              class="mt-3 w-full resize-none border-b border-white/15 bg-transparent pb-3 text-lg text-[#f4f2ed] placeholder-slate-600 transition-colors duration-300 focus:border-[#3b82f6] focus:outline-none"
            ></textarea>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2">
          <span class="font-mono text-[11px] text-slate-500">
            Opens your default mail client
          </span>
          <button
            type="submit"
            use:magnetic={{ strength: 0.25 }}
            data-cursor="SEND"
            class="group inline-flex items-center gap-3 rounded-full bg-[#3b82f6] px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-[#f4f2ed] hover:text-[#07080b]"
          >
            <span>Send Inquiry</span>
            <i class="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1"></i>
          </button>
        </div>
      </form>
    </div>
  </div>
</section>
