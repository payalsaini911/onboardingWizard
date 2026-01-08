import React, { useState } from "react";
import BusinessDetails from "./businessDetails";
import FacilitiesCourses from "./FacilitiesCourses";
import MediaUpload from "./MediaUpload";

const OnboardingWizard = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({});

  return (
    <>
      {step === 1 && (
        <BusinessDetails
          onNext={(d) => {
            setData({ ...data, business: d });
            setStep(2);
          }}
        />
      )}

      {step === 2 && (
        <FacilitiesCourses
          onBack={() => setStep(1)}
          onNext={(d) => {
            setData({ ...data, facilities: d });
            setStep(3);
          }}
        />
      )}

      {step === 3 && (
        <MediaUpload
          onBack={() => setStep(2)}
          onSubmit={(d) => {
            const finalPayload = { ...data, media: d };
            console.log("FINAL PAYLOAD", finalPayload);
            alert("Onboarding Completed!");
          }}
        />
      )}
    </>
  );
};

export default OnboardingWizard;
