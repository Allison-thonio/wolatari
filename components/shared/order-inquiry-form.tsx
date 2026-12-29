'use client'

import { FormEvent, useState } from 'react'

type Choice = { slug: string; name: string }

export function OrderInquiryForm({
  products,
  outlets,
  initialProduct,
}: {
  products: Choice[]
  outlets: (Choice & { phone: string })[]
  initialProduct: string
}) {
  const [selectedProduct, setSelectedProduct] = useState(initialProduct)
  const [selectedOutlet, setSelectedOutlet] = useState(outlets[0]?.slug ?? '')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const notes = String(formData.get('notes') ?? '').trim()
    const productName = products.find((product) => product.slug === selectedProduct)?.name ?? 'a farm product'
    const outlet = outlets.find((item) => item.slug === selectedOutlet)

    if (!outlet) {
      setError('Please choose an outlet before continuing.')
      return
    }
    if (!name) {
      setError('Please enter your name.')
      return
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number so the outlet can reach you.')
      return
    }
    setError(null)

    const message = [
      'Hello Wolatari Farms, I would like to place an order.',
      `Product: ${productName}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      notes ? `Details: ${notes}` : '',
    ].filter(Boolean).join('\n')
    const whatsappNumber = outlet.phone.replace(/\D/g, '')
    window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`)
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <label className="form-field">
        <span>Choose an outlet</span>
        <select value={selectedOutlet} onChange={(event) => setSelectedOutlet(event.target.value)} required>
          {outlets.map((outlet) => <option key={outlet.slug} value={outlet.slug}>{outlet.name}</option>)}
        </select>
      </label>
      <label className="form-field">
        <span>What are you ordering?</span>
        <select value={selectedProduct} onChange={(event) => setSelectedProduct(event.target.value)} required>
          {products.map((product) => <option key={product.slug} value={product.slug}>{product.name}</option>)}
        </select>
      </label>
      <label className="form-field">
        <span>Your name</span>
        <input
          name="name"
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          required
          maxLength={80}
        />
      </label>
      <label className="form-field">
        <span>Phone number</span>
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="next"
          required
          maxLength={32}
        />
      </label>
      <label className="form-field">
        <span>Anything else? <span className="field-optional">Optional</span></span>
        <textarea
          name="notes"
          rows={4}
          enterKeyHint="send"
          maxLength={500}
          placeholder="For example, the quantity or format you need."
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <p className="form-privacy">Your message opens in WhatsApp and is sent only when you choose to send it. This website does not store your details.</p>
      <div className="form-submit-wrap">
        <button className="button button-primary form-submit" type="submit">Continue to WhatsApp</button>
      </div>
    </form>
  )
}
