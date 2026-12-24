'use client'

import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { contactEmail } from '@/lib/site'

export function ContactForm() {
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const subject = String(data.get('subject') ?? '').trim()
        const message = String(data.get('message') ?? '').replace(/\r?\n/g, '\r\n')
        const body = `${message}\r\n\r\n${data.get('name')} (${data.get('email')})`
        window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    }

    return (
        <motion.form
            action={`mailto:${contactEmail}`}
            method="post"
            encType="text/plain"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            <motion.div
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Input
                    name="name"
                    placeholder="Your Name"
                    aria-label="Your name"
                    autoComplete="name"
                    required
                    className="w-full"
                />
            </motion.div>

            <motion.div
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                transition={{ delay: 0.2 }}
            >
                <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    aria-label="Your email"
                    autoComplete="email"
                    required
                    className="w-full"
                />
            </motion.div>

            <motion.div
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                transition={{ delay: 0.3 }}
            >
                <Input
                    name="subject"
                    placeholder="Subject"
                    aria-label="Subject"
                    required
                    className="w-full"
                />
            </motion.div>

            <motion.div
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                transition={{ delay: 0.4 }}
            >
                <Textarea
                    name="message"
                    placeholder="Your Message"
                    aria-label="Your message"
                    required
                    className="w-full min-h-[150px]"
                />
            </motion.div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <Button
                    type="submit"
                    className="w-full"
                >
                    Open email draft
                </Button>
            </motion.div>
        </motion.form>
    )
}
