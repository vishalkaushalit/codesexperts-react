import { useState, type ChangeEvent } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import PageBanner from '../../components/website/PageBanner';
import { Button, Container, Section, SectionIntro } from '../../components/website/ui';
import { publicAsset } from '../../utils/helpers';

// TODO: replace with your Formspree contact form ID (the part after /f/ in https://formspree.io/f/<id>)
const CONTACT_FORM_ID = 'mnpvaave';

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' };
type Form = typeof EMPTY;
type Field = keyof Form;

const FIELDS: Array<{ name: Field; label: string; type: string; autoComplete: string; maxLength: number; pattern?: string }> = [
    { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 255 },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 255 },
    { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', maxLength: 20, pattern: '[0-9+\\-\\s]+' },
    { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', maxLength: 255 },
];

const fieldBase = 'w-full bg-white p-2.5 text-black outline-offset-2';
const inputClass = `${fieldBase} rounded-lg`;
const textareaClass = `${fieldBase} min-h-[150px] rounded-lg`;
const errorClass = 'mt-1 block text-sm text-red-400';

export default function Contact() {
    const [state, handleSubmit] = useForm(CONTACT_FORM_ID);
    // Controlled inputs so we can clear them after a successful submit.
    const [form, setForm] = useState<Form>(EMPTY);
    const [wasSucceeded, setWasSucceeded] = useState(false);

    // When a submit succeeds, empty the fields once (React's "adjust state while rendering" pattern).
    if (state.succeeded !== wasSucceeded) {
        setWasSucceeded(state.succeeded);
        if (state.succeeded) setForm(EMPTY);
    }


    const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });

    return (
        <>
            <PageBanner title="Contact" subtitle="Let’s connect and get started" />

            <Section>
                <Container>
                    <SectionIntro title="Get in Touch" text="Contact us to publish your content and show ads to our website and get a good reach." />
                    <div className="my-6 grid items-center gap-6 md:grid-cols-2">
                        <div data-aos="fade-right" data-aos-duration="1000">
                            <img src={publicAsset('assets/images/contact_img1.webp')} alt="" className="w-full animate-float motion-reduce:animate-none" />
                        </div>

                        <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-2">
                            {FIELDS.map((f) => (
                                <div key={f.name}>
                                    <label htmlFor={f.name} className="mb-2 block text-white">
                                        {f.label}
                                    </label>
                                    <input
                                        id={f.name}
                                        name={f.name}
                                        type={f.type}
                                        required
                                        maxLength={f.maxLength}
                                        pattern={f.pattern}
                                        autoComplete={f.autoComplete}
                                        disabled={state.submitting}
                                        value={form[f.name]}
                                        onChange={update}
                                        className={inputClass}
                                    />
                                    <ValidationError prefix={f.label} field={f.name} errors={state.errors} className={errorClass} />
                                </div>
                            ))}
                            <div className="lg:col-span-2">
                                <label htmlFor="message" className="mb-2 block text-white">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    maxLength={1000}
                                    disabled={state.submitting}
                                    value={form.message}
                                    onChange={update}
                                    className={textareaClass}
                                />
                                <ValidationError prefix="Message" field="message" errors={state.errors} className={errorClass} />
                            </div>
                            <div className="flex justify-center lg:col-span-2">
                                <Button type="submit" disabled={state.submitting} className="mt-4">
                                    {state.submitting ? 'Sending…' : 'Submit'}
                                </Button>
                            </div>
                            {state.succeeded && (
                                <p role="status" className="rounded-md bg-green-100 px-4 py-3 text-green-900 lg:col-span-2">
                                    Thank you! Your message has been sent. We’ll get back to you soon.
                                </p>
                            )}
                            <ValidationError errors={state.errors} className="rounded-md bg-red-100 px-4 py-3 text-red-900 lg:col-span-2 empty:hidden" />
                        </form>
                    </div>
                </Container>
            </Section>
        </>
    );
}
