import { MessageCircle, Send } from "lucide-react"
import { site } from "@/content/site"

/** Floating chat links. Messenger shows only when site.messengerUrl is set. */
export function ChatButton() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {site.messengerUrl ? (
        <a
          href={site.messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-navy-900 shadow-lift inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-500 px-4 text-sm font-semibold transition-colors hover:bg-amber-400"
        >
          <Send className="size-5" aria-hidden />
          <span>Messenger</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
      <a
        href={`https://wa.me/${site.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-navy-900 shadow-lift inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-500 px-4 text-sm font-semibold transition-colors hover:bg-amber-400"
      >
        <MessageCircle className="size-5" aria-hidden />
        <span>
          <span className="sm:hidden">Chat</span>
          <span className="hidden sm:inline">Chat on WhatsApp</span>
        </span>
        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
      </a>
    </div>
  )
}
