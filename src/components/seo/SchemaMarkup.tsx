import React from "react";

export const SchemaMarkup: React.FC = () => {
  const physicianSchema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": "Dr. Sahil Sohi",
    "medicalSpecialty": [
      "OrthopedicSurgery",
      "SportsMedicine"
    ],
    "description": "Dr. Sahil Sohi is a US-fellowship trained Orthopaedic and Spine Surgeon in Delhi NCR specializing in Robotic Knee, Hip Replacement, Arthroscopy & Sports Medicine.",
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "University of Missouri, Columbia, USA"
      },
      {
        "@type": "EducationalOrganization",
        "name": "UCMS & GTB Hospital, Delhi"
      }
    ],
    "hospitalAffiliation": [
      {
        "@type": "Hospital",
        "name": "Fortis Escorts - Okhla Road, New Delhi"
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi NCR",
      "addressCountry": "IN"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "248"
    }
  };

  const medicalClinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "Dr. Sahil Sohi — Robotic Joint Center (Fortis Healthcare)",
    "telephone": "+91-98765-43210",
    "openingHours": [
      "Mo,We,Fr 10:00-14:00"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Escorts Heart Institute, Okhla Road",
      "addressLocality": "New Delhi",
      "addressRegion": "Delhi NCR",
      "postalCode": "110025",
      "addressCountry": "IN"
    },
    "url": "https://drsahilsohi.com"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalClinicSchema) }}
      />
    </>
  );
};
