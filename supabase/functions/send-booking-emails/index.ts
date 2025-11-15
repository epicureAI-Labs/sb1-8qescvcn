/*
  # Send Booking Confirmation Emails

  1. New Edge Function
    - Sends confirmation email to patient
    - Sends notification email to doctor (habibmos@gmail.com)
    - Uses Resend API for reliable email delivery

  2. Email Templates
    - Professional confirmation email for patients
    - Notification email for doctor with booking details

  3. Error Handling
    - Comprehensive error handling and logging
    - CORS support for frontend requests
*/

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

interface BookingEmailData {
  patientName: string
  patientEmail: string
  consultationType: string
  location?: string
  date: string
  time: string
  disorder?: string
  notes?: string
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { bookingData }: { bookingData: BookingEmailData } = await req.json()

    // Get Resend API key from environment variables
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY environment variable is not set')
    }

    const doctorEmail = 'habibmos@gmail.com'

    // Format date for display
    const formattedDate = new Date(bookingData.date).toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    // Patient confirmation email
    const patientEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Consultation Booking Confirmation</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #27AE60; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background-color: #f9f9f9; }
            .booking-details { background-color: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Consultation Booking Confirmation</h1>
            </div>
            <div class="content">
              <p>Dear ${bookingData.patientName},</p>
              
              <p>Thank you for booking a consultation with Dr. Ahmed Habib. We have received your booking request and will contact you within 24 hours to confirm your appointment.</p>
              
              <div class="booking-details">
                <h3>Booking Details:</h3>
                <p><strong>Patient:</strong> ${bookingData.patientName}</p>
                <p><strong>Email:</strong> ${bookingData.patientEmail}</p>
                <p><strong>Consultation Type:</strong> ${bookingData.consultationType === 'online' ? 'Online Consultation' : 'In-Person Consultation'}</p>
                ${bookingData.location ? `<p><strong>Location:</strong> ${bookingData.location}</p>` : ''}
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${bookingData.time}</p>
                ${bookingData.disorder ? `<p><strong>Condition:</strong> ${bookingData.disorder}</p>` : ''}
                ${bookingData.notes ? `<p><strong>Additional Notes:</strong> ${bookingData.notes}</p>` : ''}
              </div>
              
              <p>If you need to make any changes to your appointment or have any questions, please contact us.</p>
              
              <p>We look forward to providing you with excellent care.</p>
              
              <p>Best regards,<br>
              Dr. Ahmed Habib's Practice</p>
            </div>
            <div class="footer">
              <p>This is an automated confirmation email. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `

    // Doctor notification email
    const doctorEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Consultation Booking</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #2C3E50; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background-color: #f9f9f9; }
            .booking-details { background-color: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
            .urgent { background-color: #e74c3c; color: white; padding: 10px; border-radius: 5px; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Consultation Booking</h1>
            </div>
            <div class="content">
              <div class="urgent">
                <strong>Action Required:</strong> New patient booking requires confirmation within 24 hours.
              </div>
              
              <div class="booking-details">
                <h3>Patient Information:</h3>
                <p><strong>Name:</strong> ${bookingData.patientName}</p>
                <p><strong>Email:</strong> ${bookingData.patientEmail}</p>
                
                <h3>Consultation Details:</h3>
                <p><strong>Type:</strong> ${bookingData.consultationType === 'online' ? 'Online Consultation' : 'In-Person Consultation'}</p>
                ${bookingData.location ? `<p><strong>Location:</strong> ${bookingData.location}</p>` : ''}
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${bookingData.time}</p>
                ${bookingData.disorder ? `<p><strong>Condition:</strong> ${bookingData.disorder}</p>` : ''}
                ${bookingData.notes ? `<p><strong>Patient Notes:</strong> ${bookingData.notes}</p>` : ''}
              </div>
              
              <p>Please contact the patient to confirm this appointment.</p>
            </div>
          </div>
        </body>
      </html>
    `

    // Send emails using Resend API
    const emailPromises = [
      // Patient confirmation email
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Dr. Ahmed Habib <onboarding@resend.dev>',
          to: [bookingData.patientEmail],
          subject: 'Consultation Booking Confirmation - Dr. Ahmed Habib',
          html: patientEmailHtml,
        }),
      }),
      // Doctor notification email
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Booking System <onboarding@resend.dev>',
          to: [doctorEmail],
          subject: `New Consultation Booking - ${bookingData.patientName} (${formattedDate} at ${bookingData.time})`,
          html: doctorEmailHtml,
        }),
      }),
    ]

    const emailResults = await Promise.allSettled(emailPromises)

    // Check results
    const patientEmailResult = emailResults[0]
    const doctorEmailResult = emailResults[1]

    let success = true
    let errors = []

    if (patientEmailResult.status === 'rejected') {
      success = false
      errors.push(`Patient email failed: ${patientEmailResult.reason}`)
    } else {
      const patientResponse = patientEmailResult.value
      if (!patientResponse.ok) {
        success = false
        const errorText = await patientResponse.text()
        errors.push(`Patient email failed: ${errorText}`)
      }
    }

    if (doctorEmailResult.status === 'rejected') {
      success = false
      errors.push(`Doctor email failed: ${doctorEmailResult.reason}`)
    } else {
      const doctorResponse = doctorEmailResult.value
      if (!doctorResponse.ok) {
        success = false
        const errorText = await doctorResponse.text()
        errors.push(`Doctor email failed: ${errorText}`)
      }
    }

    return new Response(
      JSON.stringify({
        success,
        message: success ? 'Emails sent successfully' : 'Some emails failed to send',
        errors: errors.length > 0 ? errors : undefined,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: success ? 200 : 500,
      }
    )

  } catch (error) {
    console.error('Error in send-booking-emails function:', error)
    
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    )
  }
})