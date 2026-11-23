import BorderDrawButton from "@/components/BorderDrawButton";

export default function BookingPrompt({ title = "Could we make something like this for you?", text = "Tell me about your idea, even if it is still taking shape." }) {
  return <aside className="booking-prompt" aria-label="Start your project">
    <div><h2>{title}</h2><p>{text}</p></div>
    <BorderDrawButton href="/enquire" variant="primary">Start your project</BorderDrawButton>
  </aside>;
}
