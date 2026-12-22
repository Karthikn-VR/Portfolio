import React, { useEffect, useRef, useState } from 'react'
import aiAzure from '../../Certificates/Ai-in-Azure.png'
import awsArchitecting from '../../Certificates/aws-academy-graduate-cloud-architecting-training-ba.png'
import awsFoundations from '../../Certificates/aws-academy-graduate-cloud-foundations-training-bad.png'
import awsOperations from '../../Certificates/aws-academy-graduate-cloud-operations-training-badg.png'
import awsMachineLearning from '../../Certificates/aws-academy-graduate-machine-learning-foundations-t.png'
import awsGenerativeAi from '../../Certificates/aws-educate-introduction-to-generative-ai-training-.png'
import cs50 from '../../Certificates/cs50.png'
import genAi from '../../Certificates/GenAi.png'
import openAiAppliedAi from '../../Certificates/OpenAi-AppliedAi.png'
import openAi from '../../Certificates/openAi.png'

const certificates = [
  { title: 'AI in Azure', organization: 'Microsoft Azure', image: aiAzure },
  { title: 'Cloud Architecting', organization: 'AWS Academy', image: awsArchitecting },
  { title: 'Cloud Foundations', organization: 'AWS Academy', image: awsFoundations },
  { title: 'Cloud Operations', organization: 'AWS Academy', image: awsOperations },
  { title: 'Machine Learning Foundations', organization: 'AWS Academy', image: awsMachineLearning },
  { title: 'Introduction to Generative AI', organization: 'AWS Educate', image: awsGenerativeAi },
  { title: 'CS50', organization: 'Harvard University', image: cs50 },
  { title: 'Generative AI', organization: 'Certificate', image: genAi },
  { title: 'Applied AI', organization: 'OpenAI', image: openAiAppliedAi },
  { title: 'OpenAI', organization: 'Certificate', image: openAi },
]

const credlyBadges = [
  'a4a3886d-a68b-48f1-9ed1-a0b7814cb9c3',
  '798bd0c5-2236-4d52-b23a-5e5d8daba9a5',
  '33f397a4-d640-4c50-8a97-b0e26f96fe24',
  'f4c8ec7c-4e42-4a32-a11a-40647b0f6032',
  '3b7cccb8-8688-4a49-9c0b-4bb867340591',
]

function CredlyBadges() {
  const [open, setOpen] = useState(false)
  const badgeContainer = useRef(null)

  useEffect(() => {
    if (!open || !badgeContainer.current) return
    if (document.querySelector('script[data-credly-embed]')) return

    const script = document.createElement('script')
    script.src = 'https://cdn.credly.com/assets/utilities/embed.js'
    script.async = true
    script.dataset.credlyEmbed = 'true'
    badgeContainer.current.appendChild(script)
  }, [open])

  return (
    <details className="credly-archive" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="mono"><span>VIEW VERIFIED AWS BADGES</span><span aria-hidden="true">↗</span></summary>
      <div className="credly-badges" ref={badgeContainer}>
        {credlyBadges.map((badgeId) => (
          <div key={badgeId} data-iframe-width="150" data-iframe-height="270" data-share-badge-id={badgeId} data-share-badge-host="https://www.credly.com" />
        ))}
      </div>
    </details>
  )
}

export default function CertificationsSection() {
  return (
    <section className="certifications" id="certifications">
      <div className="section-head mono">
        <span>CERTIFICATIONS</span>
        <span>{String(certificates.length).padStart(2, '0')} CREDENTIALS</span>
      </div>
      <div className="cert-grid">
        {certificates.map((certificate, index) => (
          <a className="cert-tile" key={certificate.title} href={certificate.image} target="_blank" rel="noreferrer" aria-label={`View ${certificate.title} certificate from ${certificate.organization}`}>
            <span className="cert-tile-number mono">{String(index + 1).padStart(2, '0')}</span>
            <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" />
            <span className="cert-tile-caption"><strong>{certificate.title}</strong><span>{certificate.organization}</span></span>
            <span className="cert-tile-open" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
      <CredlyBadges />
    </section>
  )
}
