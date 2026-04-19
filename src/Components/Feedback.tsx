import { useState } from "react";

const Feedback: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    course: "",
    rating: "",
    comments: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.studentName || !formData.course || !formData.rating || !formData.comments) {
      alert("NEED INPUT.");
      return;
    }
    if (Number(formData.rating) < 1 || Number(formData.rating) > 5) {
      alert("Rating 1 to 5 only");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: formData.studentName,
          course: formData.course,
          rating: Number(formData.rating),
          comments: formData.comments,
        }),
      });
      const data = await res.json();
      alert(data.message);
      setFormData({studentName:"",course:"",rating:"",comments:"" });
    } catch (error) {
      console.error(error);
      alert("Error submitting feedback.");
    }
  };

  return (

    <form onSubmit={handleSubmit}>
       <h1>Student Feedback</h1>
      <input
        type="text"
        name="studentName"
        placeholder="Student Name"
        value={formData.studentName}
        onChange={handleChange}
      />

      <select
        name="course"
        value={formData.course}
        onChange={handleChange}
      >
        <option value="">Select a Course</option>
        <option value="Information Technology">Information Technology</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Computer Engineer">Computer Engineer</option>
      </select>

      <div>
        {[1, 2, 3, 4, 5].map((num) => (
          <label key={num}>
            <input
              type="radio"
              name="rating"
              value={String(num)}
              checked={formData.rating === String(num)}
              onChange={handleChange}
            />
            {num}
          </label>
        ))}
      </div>

      <textarea
        name="comments"
        placeholder="Comments"
        rows={4}
        value={formData.comments}
        onChange={handleChange}
      />

      <button type="submit">SUBMIT</button>
    </form>
  );
};

export default Feedback;
