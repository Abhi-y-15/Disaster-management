import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { emergencyContacts } from "@/lib/data"
import { Phone } from "lucide-react"

export function EmergencyDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Emergency Contacts (India)</DialogTitle>
          <DialogDescription>
            In case of an emergency, please use the following numbers.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {emergencyContacts.map((contact) => (
            <div key={contact.name} className="flex items-center justify-between p-2 rounded-md transition-colors hover:bg-secondary">
              <div>
                <p className="font-semibold">{contact.name}</p>
                <p className="text-sm text-muted-foreground">{contact.description}</p>
              </div>
              <a href={`tel:${contact.number.replace(/\s/g, '')}`} className="flex items-center gap-2 font-mono text-lg font-bold text-accent-foreground rounded-md bg-accent/20 px-3 py-1 hover:bg-accent/30">
                <Phone className="h-4 w-4" />
                {contact.number}
              </a>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
