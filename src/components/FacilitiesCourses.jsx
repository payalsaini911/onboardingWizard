import React, { useEffect, useState } from "react";

const DRAFT_KEY = "institution_onboarding_step2";

const FACILITIES = [
  "Library",
  "Computer Lab",
  "Hostel",
  "Transport",
  "Playground",
  "WiFi",
  "Smart Classes",
];

const FacilitiesCourses = ({ onBack, onNext }) => {
  const [facilities, setFacilities] = useState([]);
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState("");
  const [feeRange, setFeeRange] = useState([5000, 50000]);

  // Load saved draft
  useEffect(() => {
    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      const parsed = JSON.parse(draft);
      setFacilities(parsed.facilities || []);
      setCourses(parsed.courses || []);
      setFeeRange(parsed.feeRange || [5000, 50000]);
    }
  }, []);

  // Auto save draft
  useEffect(() => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ facilities, courses, feeRange })
    );
  }, [facilities, courses, feeRange]);

  //Toggle facility chip
  const toggleFacility = (facility) => {
    setFacilities((prev) =>
      prev.includes(facility)
        ? prev.filter((f) => f !== facility)
        : [...prev, facility]
    );
  };

  // Add course
  const addCourse = () => {
    if (newCourse.trim() && !courses.includes(newCourse)) {
      setCourses([...courses, newCourse]);
      setNewCourse("");
    }
  };

  // Remove course
  const removeCourse = (course) => {
    setCourses(courses.filter((c) => c !== course));
  };

  const handleNext = () => {
    localStorage.removeItem(DRAFT_KEY);
    onNext({
      facilities,
      courses,
      feeRange,
    });
  };

  return (
    <div className="step-form">
      <h2>Facilities & Courses</h2>

      {/* Facilities */}
      <h4>Facilities</h4>
      <div className="chip-container">
        {FACILITIES.map((facility) => (
          <div
            key={facility}
            className={`chip ${
              facilities.includes(facility) ? "selected" : ""
            }`}
            onClick={() => toggleFacility(facility)}
          >
            {facility}
          </div>
        ))}
      </div>

      {/* Courses */}
      <h4>Courses Offered</h4>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          placeholder="Add course"
          value={newCourse}
          onChange={(e) => setNewCourse(e.target.value)}
        />
        <button onClick={addCourse}>Add</button>
      </div>

      <div className="chip-container">
        {courses.map((course) => (
          <div key={course} className="chip selected">
            {course}
            <span onClick={() => removeCourse(course)}> ✕</span>
          </div>
        ))}
      </div>

      {/* Fee Range */}
      <h4>Fee Range (Annual)</h4>
      <p>
        ₹{feeRange[0]} – ₹{feeRange[1]}
      </p>

      <input
        type="range"
        min="1000"
        max="100000"
        step="1000"
        value={feeRange[0]}
        onChange={(e) =>
          setFeeRange([Number(e.target.value), feeRange[1]])
        }
      />

      <input
        type="range"
        min="1000"
        max="100000"
        step="1000"
        value={feeRange[1]}
        onChange={(e) =>
          setFeeRange([feeRange[0], Number(e.target.value)])
        }
      />

      <div style={{ marginTop: "20px" }}>
        <button onClick={onBack}>Back</button>
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
};

export default FacilitiesCourses;
