import { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { publicAsset } from '../../utils/helpers';
import { Button, Container, H2, Lead } from './ui';

// TODO: replace with your Formspree subscribe form ID (the part after /f/ in https://formspree.io/f/<id>)
const SUBSCRIBE_FORM_ID = 'xbgyrryv';

export default function Newsletter() {
    const [state, handleSubmit] = useForm(SUBSCRIBE_FORM_ID);
    // Controlled input so we can clear it after a successful subscribe.
    const [email, setEmail] = useState('');
    const [wasSucceeded, setWasSucceeded] = useState(false);

    // When a subscribe succeeds, empty the field once (React's "adjust state while rendering" pattern).
    if (state.succeeded !== wasSucceeded) {
        setWasSucceeded(state.succeeded);
        if (state.succeeded) setEmail('');
    }

    return (
        <section className="bg-surface py-[70px]">
            <Container className="grid gap-6 lg:grid-cols-2">
                <div>
                    <div className="flex flex-col gap-2.5">
                        <H2>Let’s discuss the idea</H2>
                        <Lead>
                            Every great project begins with a conversation. At CodesExperts, we’re here to listen, understand your vision, and turn it
                            into reality. Whether it’s web development, digital marketing, UI/UX, or branding, our team is ready to craft solutions that
                            match your goals. Let’s connect and build something extraordinary together!
                        </Lead>
                    </div>
                    <form className="mt-[30px]" onSubmit={handleSubmit}>
                        <div className="flex items-center gap-2">
                            <label htmlFor="newsletter_email" className="sr-only">
                                Email
                            </label>
                            <input
                                type="email"
                                id="newsletter_email"
                                name="email"
                                required
                                disabled={state.submitting}
                                autoComplete="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-3/5 rounded-lg bg-white p-2.5 text-black placeholder:text-slate-500"
                            />
                            <Button type="submit" disabled={state.submitting}>
                                {state.submitting ? 'Subscribing…' : 'Subscribe'}
                            </Button>
                        </div>
                        {state.succeeded && (
                            <p role="status" className="mt-2 text-green-400">
                                Thank you for subscribing!
                            </p>
                        )}
                        <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-2 block text-red-400" />
                    </form>
                </div>
                <img src={publicAsset('assets/images/newsletter.webp')} alt="" className="w-full" loading="lazy" />
            </Container>
        </section>
    );
}
