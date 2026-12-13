"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Copy, 
  Check, 
  Building2, 
  QrCode, 
  ShieldCheck, 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  Award,
  Info,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle
} from "lucide-react";

interface ImpactTier {
  amount: number;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const impactTiers: ImpactTier[] = [
  {
    amount: 500,
    label: "Learning Materials",
    description: "Helps provide textbooks, notebooks and essential classroom materials for students.",
    icon: <BookOpen className="text-brand-gold" size={24} />,
  },
  {
    amount: 1200,
    label: "Student Learning Support",
    description: "Contributes to academic instruction, supervised study, monitoring and mentoring.",
    icon: <GraduationCap className="text-brand-clay" size={24} />,
  },
  {
    amount: 3500,
    label: "Classroom Support",
    description: "Helps provide teaching materials, learning activities and academic guidance.",
    icon: <Award className="text-emerald-600" size={24} />,
  },
  {
    amount: 10000,
    label: "Academy Operations",
    description: "Supports teaching resources, essential equipment and day-to-day learning operations.",
    icon: <Sparkles className="text-brand-gold" size={24} />,
  },
];

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | "custom">(1200);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorReference, setDonorReference] = useState("");
  const [paymentMode, setPaymentMode] = useState("upi");
  const [receiptPrepared, setReceiptPrepared] = useState(false);
  const [preparedEmailUrl, setPreparedEmailUrl] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const bankDetails = {
    accountName: "ISLAH FOUNDATION",
    bankName: "Central Bank of India",
    accountNumber: "4180369050",
    ifscCode: "CBIN0281054",
    branch: "Bahadurganj, Kishanganj",
    accountType: "Current Account",
    upiId: "20261207000230-qrp@cbin",
  };

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard access is unavailable");
      }
      await navigator.clipboard.writeText(text);
      setCopyError(null);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2500);
    } catch {
      setCopiedField(null);
      setCopyError("Copy was blocked by your browser. Please select and copy the detail manually.");
    }
  };

  const currentEffectiveAmount =
    selectedAmount === "custom"
      ? Math.max(0, Number.parseInt(customAmount, 10) || 0)
      : selectedAmount;

  const amountText = currentEffectiveAmount > 0
    ? `₹${currentEffectiveAmount.toLocaleString("en-IN")}`
    : "the transferred amount";
  const upiPaymentUrl = currentEffectiveAmount > 0
    ? `upi://pay?pa=${encodeURIComponent(bankDetails.upiId)}&pn=${encodeURIComponent(bankDetails.accountName)}&am=${currentEffectiveAmount}&cu=INR`
    : null;
  const receiptMessage = encodeURIComponent(
    `Hello Islah Foundation, I have made a donation of ${amountText} and would like to request a donation receipt. Please let me know which transaction details you need for verification.`
  );
  const whatsappReceiptUrl = `https://wa.me/918757619741?text=${receiptMessage}`;
  const emailReceiptUrl = `mailto:islahfoundation.ngo@gmail.com?subject=${encodeURIComponent("Donation receipt request")}&body=${receiptMessage}`;

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (currentEffectiveAmount < 1) {
      setFormError("Please choose a valid donation amount before preparing your receipt request.");
      return;
    }

    const paymentLabels: Record<string, string> = {
      upi: "UPI / QR Code",
      neft: "NEFT / RTGS / IMPS",
      cheque: "Cheque / Demand Draft",
    };
    const emailBody = [
      "Hello Islah Foundation,",
      "",
      "I have completed a donation and would like to request a donation receipt.",
      "",
      `Name: ${donorName}`,
      `Email: ${donorEmail}`,
      `Mobile / WhatsApp: ${donorPhone}`,
      `Amount: ${amountText}`,
      `Payment method: ${paymentLabels[paymentMode] ?? paymentMode}`,
      `Transaction ID / UTR: ${donorReference || "Not provided"}`,
      "",
      "Please verify the contribution against your bank records and let me know if any additional information is required.",
    ].join("\n");

    const mailtoUrl = `mailto:islahfoundation.ngo@gmail.com?subject=${encodeURIComponent("Donation receipt request")}&body=${encodeURIComponent(emailBody)}`;
    setFormError(null);
    setPreparedEmailUrl(mailtoUrl);
    setReceiptPrepared(true);
    window.location.href = mailtoUrl;
  };

  return (
    <div className="bg-[#fbf8f1] min-h-screen pb-12 lg:pb-16">
      {/* Hero Section */}
      <section className="bg-brand-green text-white py-12 lg:py-16 relative overflow-hidden">
        <Image 
          src="/images/headers/header-join-us.png" 
          alt="Support Our Work" 
          fill 
          className="object-cover z-0 opacity-25 mix-blend-luminosity" 
          priority 
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold mb-4 border-b border-brand-gold/30 pb-2">
            Support Educational Equity
          </span>
          <h1 className="font-serif text-3xl md:text-5xl mb-4 max-w-3xl mx-auto">
            Invest in a Child’s Future in Kishanganj
          </h1>
          <p className="text-sm md:text-base text-brand-sage max-w-2xl mx-auto leading-relaxed">
            Your contribution supports structured learning, teaching resources, supervised study, mentoring, Tarbiyah and educational opportunity through Islah Academy.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-8 lg:mt-12 max-w-6xl">
        
        {/* Step 1: Select Contribution Tier */}
        <div className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-clay block mb-2">Step 1</span>
            <h2 className="font-serif text-2xl md:text-3xl text-brand-green">Choose Your Impact Level</h2>
            <p className="text-xs md:text-sm text-gray-600 mt-1">Select a contribution amount or enter a custom sum to see how your support changes lives.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {impactTiers.map((tier) => (
              <button
                key={tier.amount}
                type="button"
                onClick={() => {
                  setSelectedAmount(tier.amount);
                  setCustomAmount("");
                }}
                aria-pressed={selectedAmount === tier.amount}
                className={`p-6 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                  selectedAmount === tier.amount
                    ? "bg-white border-brand-green shadow-lg ring-2 ring-brand-green/20"
                    : "bg-white/80 border-gray-200 hover:border-brand-sage hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 bg-brand-ivory rounded-xl">{tier.icon}</div>
                    {selectedAmount === tier.amount && (
                      <CheckCircle2 size={20} className="text-brand-green" />
                    )}
                  </div>
                  <span className="text-2xl font-bold text-brand-green block">₹{tier.amount.toLocaleString("en-IN")}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-clay block mb-2">{tier.label}</span>
                  <p className="text-xs text-gray-600 leading-relaxed">{tier.description}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Custom Amount Selector */}
          <div className="mt-4 bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal shrink-0">Or Enter Custom Amount:</span>
            <div className="relative w-full sm:w-64">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-brand-green">₹</span>
              <input
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                placeholder="e.g. 5000"
                value={customAmount}
                onChange={(e) => {
                  const nextAmount = e.target.value;
                  setCustomAmount(nextAmount.startsWith("-") ? "" : nextAmount);
                  setSelectedAmount("custom");
                }}
                aria-label="Custom donation amount in rupees"
                className="w-full pl-8 pr-4 py-2 text-sm font-bold border border-brand-sage rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green bg-brand-ivory/50"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Payment Details (Bank & UPI) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Bank Transfer Details */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-brand-green/10 text-brand-green rounded-xl">
                  <Building2 size={22} />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-brand-green">Direct Bank Transfer (NEFT / RTGS / IMPS)</h3>
                  <p className="text-xs text-gray-500">Transfer directly to Islah Foundation’s official trust account</p>
                </div>
              </div>

              <div className="space-y-3 mt-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-brand-ivory rounded-xl border border-gray-100 text-xs">
                  <span className="font-bold text-gray-500 uppercase tracking-wider">Account Name</span>
                  <div className="flex items-center gap-2 mt-1 sm:mt-0 font-bold text-brand-green text-sm">
                    <span>{bankDetails.accountName}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(bankDetails.accountName, "accName")}
                      className="p-1 text-gray-400 hover:text-brand-green"
                      title="Copy Account Name"
                      aria-label="Copy account name"
                    >
                      {copiedField === "accName" ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-brand-ivory rounded-xl border border-gray-100 text-xs">
                  <span className="font-bold text-gray-500 uppercase tracking-wider">Bank Name</span>
                  <span className="font-bold text-brand-charcoal text-sm mt-1 sm:mt-0">{bankDetails.bankName}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-brand-ivory rounded-xl border border-gray-100 text-xs">
                  <span className="font-bold text-gray-500 uppercase tracking-wider">Account Number</span>
                  <div className="flex items-center gap-2 mt-1 sm:mt-0 font-mono font-bold text-brand-green text-sm">
                    <span>{bankDetails.accountNumber}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(bankDetails.accountNumber, "accNum")}
                      className="p-1 text-gray-400 hover:text-brand-green"
                      title="Copy Account Number"
                      aria-label="Copy account number"
                    >
                      {copiedField === "accNum" ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-brand-ivory rounded-xl border border-gray-100 text-xs">
                  <span className="font-bold text-gray-500 uppercase tracking-wider">IFSC Code</span>
                  <div className="flex items-center gap-2 mt-1 sm:mt-0 font-mono font-bold text-brand-green text-sm">
                    <span>{bankDetails.ifscCode}</span>
                    <button 
                      type="button"
                      onClick={() => copyToClipboard(bankDetails.ifscCode, "ifsc")}
                      className="p-1 text-gray-400 hover:text-brand-green"
                      title="Copy IFSC Code"
                      aria-label="Copy IFSC code"
                    >
                      {copiedField === "ifsc" ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-brand-ivory rounded-xl border border-gray-100 text-xs">
                  <span className="font-bold text-gray-500 uppercase tracking-wider">Branch & Type</span>
                  <span className="font-bold text-brand-charcoal text-xs mt-1 sm:mt-0">{bankDetails.branch} ({bankDetails.accountType})</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 p-3 rounded-lg">
              <ShieldCheck size={18} className="shrink-0 text-emerald-600" />
              <span>Verify the beneficiary name before authorising payment. Islah Foundation will never ask for your OTP, UPI PIN or banking password.</span>
            </div>
          </div>

          {/* UPI & QR Code */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between text-center">
            <div>
              <div className="p-3 bg-brand-clay/10 text-brand-clay rounded-xl w-fit mx-auto mb-3">
                <QrCode size={28} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-green mb-1">Instant UPI Transfer</h3>
              <p className="text-xs text-gray-500 mb-6">Scan with PhonePe, Google Pay, Paytm, or BHIM</p>

              {/* QR Code Container */}
              <div className="w-44 h-44 bg-brand-ivory rounded-2xl border-2 border-dashed border-brand-sage mx-auto flex flex-col items-center justify-center p-3 mb-6 shadow-inner relative group">
                <Image
                  src="/images/qr-code.jpg"
                  alt="UPI QR Code"
                  width={130}
                  height={150}
                  className="rounded-lg object-contain"
                />
              </div>

              {/* Copy UPI ID */}
              <div className="bg-brand-ivory p-3 rounded-xl border border-gray-200 flex items-center justify-between max-w-xs mx-auto text-xs">
                <span className="font-mono font-bold text-brand-green">{bankDetails.upiId}</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(bankDetails.upiId, "upi")}
                  className="px-2.5 py-1 bg-brand-green text-white rounded font-bold text-[10px] uppercase hover:bg-[#083F33] transition-colors flex items-center gap-1"
                  aria-label="Copy UPI ID"
                >
                  {copiedField === "upi" ? (
                    <>
                      <Check size={12} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> Copy
                    </>
                  )}
                </button>
              </div>

              {upiPaymentUrl ? (
                <a
                  href={upiPaymentUrl}
                  className="mt-4 mx-auto flex min-h-12 max-w-xs items-center justify-center gap-2 rounded-lg bg-brand-gold px-5 text-sm font-bold text-white transition-colors hover:bg-[#a6822c]"
                >
                  Open UPI App <ExternalLink size={16} aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-4 text-sm text-brand-clay">Choose a valid amount to open your UPI app.</p>
              )}
            </div>

            <p className="text-sm text-gray-500 mt-6">
              Enter amount <strong className="text-brand-green">₹{currentEffectiveAmount.toLocaleString("en-IN")}</strong> in your UPI app when scanning.
            </p>
          </div>
        </div>

        <div className="sr-only" aria-live="polite">
          {copiedField ? "Copied to clipboard." : ""}
        </div>
        {copyError && (
          <p role="alert" className="mb-8 text-center text-sm font-medium text-brand-clay">
            {copyError}
          </p>
        )}

        {/* Step 3: Donation Receipt Request */}
        <div className="bg-white p-6 md:p-10 rounded-2xl border border-gray-100 shadow-sm max-w-4xl mx-auto">
          {receiptPrepared ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="font-serif text-3xl text-brand-green mb-2">Your Receipt Request Is Ready</h3>
              <p className="text-sm text-gray-600 max-w-lg mx-auto mb-6 leading-relaxed">
                Your email app should open with a prepared request. Review and send that email to complete the request. Nothing is recorded until you send the email or contact us on WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={preparedEmailUrl || emailReceiptUrl}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-green px-6 text-sm font-bold text-white transition-colors hover:bg-[#083F33]"
                >
                  <Mail size={17} aria-hidden="true" /> Open Email Again
                </a>
                <a
                  href={whatsappReceiptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brand-green px-6 text-sm font-bold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
                >
                  <MessageCircle size={17} aria-hidden="true" /> Request via WhatsApp
                </a>
              </div>
              <button
                type="button"
                onClick={() => setReceiptPrepared(false)}
                className="mt-5 text-sm font-bold text-brand-green underline underline-offset-4"
              >
                Prepare Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-clay block mb-1">Step 3</span>
                <h3 className="font-serif text-2xl text-brand-green">Request Digital Donation Receipt</h3>
                <p className="text-sm text-gray-500">After completing your transfer, prepare an email request so the contribution can be verified against the Foundation&apos;s bank records.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase font-bold text-brand-green block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mohammad Rahil"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-brand-sage rounded-lg bg-brand-ivory/50 focus:outline-none focus:ring-2 focus:ring-brand-green"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-bold text-brand-green block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahil@example.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-brand-sage rounded-lg bg-brand-ivory/50 focus:outline-none focus:ring-2 focus:ring-brand-green"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-bold text-brand-green block mb-1">Mobile / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 87576 19741"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-brand-sage rounded-lg bg-brand-ivory/50 focus:outline-none focus:ring-2 focus:ring-brand-green"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-bold text-brand-green block mb-1">Transaction ID / UTR (Optional)</label>
                  <input
                    type="text"
                    placeholder="Enter your payment reference"
                    value={donorReference}
                    onChange={(e) => setDonorReference(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-brand-sage rounded-lg bg-brand-ivory/50 focus:outline-none focus:ring-2 focus:ring-brand-green"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase font-bold text-brand-green block mb-1">Payment Method Used</label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-brand-sage rounded-lg bg-brand-ivory/50 focus:outline-none focus:ring-2 focus:ring-brand-green"
                  >
                    <option value="upi">UPI / QR Code Scan</option>
                    <option value="neft">Bank NEFT / RTGS / IMPS</option>
                    <option value="cheque">Cheque / Demand Draft</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase font-bold text-brand-green block mb-1">Selected Amount (₹)</label>
                  <input
                    type="text"
                    disabled
                    value={`₹${currentEffectiveAmount.toLocaleString("en-IN")}`}
                    className="w-full px-3.5 py-2.5 text-sm border border-brand-sage rounded-lg bg-gray-100 font-bold text-brand-green cursor-not-allowed"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-brand-green text-white py-3.5 rounded-lg font-bold uppercase tracking-wider hover:bg-[#083F33] transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Mail size={17} aria-hidden="true" /> Prepare Email Receipt Request
              </button>

              <div className="text-center">
                <a
                  href={whatsappReceiptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-sm font-bold text-brand-green underline underline-offset-4"
                >
                  <MessageCircle size={17} aria-hidden="true" /> Prefer WhatsApp? Start a receipt request
                </a>
              </div>

              <p className="text-center text-sm text-gray-500">
                Never share your OTP, UPI PIN, card PIN or banking password with anyone.
              </p>
            </form>
          )}
        </div>

        {/* Tax Exemption & Governance Notice */}
        <div className="mt-8 bg-white p-6 rounded-xl border border-brand-sage/40 flex flex-col md:flex-row items-start gap-4 max-w-4xl mx-auto text-xs">
          <Info size={22} className="text-brand-clay shrink-0 mt-0.5" />
          <div className="space-y-1 text-gray-600 leading-relaxed">
            <p className="font-bold text-brand-charcoal">Tax & Governance Information:</p>
            <p>
              Islah Foundation is a registered public charitable trust in Bihar, India. Its 80G application is currently under processing, so donations do not yet qualify for an 80G tax deduction. For financial compliance queries, email <a href="mailto:islahfoundation.ngo@gmail.com" className="text-brand-green font-bold hover:underline">islahfoundation.ngo@gmail.com</a> or review the <Link href="/policies/donation" className="text-brand-green font-bold hover:underline">Donation Policy</Link>.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
