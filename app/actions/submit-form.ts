"use server"

export async function submitJoinForm(formData: {
  name: string
  whatsapp: string
  age: string
  gender: string
  society: string
}) {
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        subject: "New Bhakt Registration - Shri Ramayan Shobha Yatra",
        from_name: "Ramayan Yatra Website",
        name: formData.name,
        whatsapp: formData.whatsapp,
        age: formData.age,
        gender: formData.gender,
        society: formData.society,
      }),
    })

    const data = await response.json()

    if (data.success) {
      return { success: true, message: "Registration successful! We'll contact you soon." }
    } else {
      return { success: false, message: "Something went wrong. Please try again." }
    }
  } catch (error) {
    console.error("[v0] Form submission error:", error)
    return { success: false, message: "Failed to submit form. Please try again later." }
  }
}

export async function submitContactForm(formData: {
  name: string
  phone: string
  subject: string
  message: string
}) {
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        subject: `Contact Form: ${formData.subject} - Shri Ramayan Shobha Yatra`,
        from_name: "Ramayan Yatra Website",
        name: formData.name,
        phone: formData.phone,
        inquiry_type: formData.subject,
        message: formData.message,
      }),
    })

    const data = await response.json()

    if (data.success) {
      return { success: true, message: "Message sent successfully! We'll get back to you soon." }
    } else {
      return { success: false, message: "Something went wrong. Please try again." }
    }
  } catch (error) {
    console.error("[v0] Contact form submission error:", error)
    return { success: false, message: "Failed to send message. Please try again later." }
  }
}
