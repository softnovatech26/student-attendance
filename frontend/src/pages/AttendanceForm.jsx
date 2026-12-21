
import { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

export default function AttendanceForm() {

  const getCurrentDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const getCurrentTime = () => {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    return `${hours}:${minutes}`;
  };

  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    teacherName: "",
    courseName: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => {

      const updatedData = {
        ...prev,
        [name]: value,
      };

      // Current date select hone par current time automatically set hogi
      if (name === "date") {

        if (value === getCurrentDate()) {
          updatedData.time = getCurrentTime();
        } else {
          updatedData.time = "";
        }

      }

      return updatedData;
    });

  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/attendance/submit",
        {
          fullName: formData.fullName,
          studentId: formData.studentId,
          teacherName: formData.teacherName,
          courseName: formData.courseName,
          date: formData.date,
          time: formData.time,
        }
      );

      console.log(response.data);

      alert("✅ Attendance Submitted");

      setFormData({
        fullName: "",
        studentId: "",
        teacherName: "",
        courseName: "",
        date: "",
        time: "",
      });

    } catch (error) {

      console.error("Submit error:", error);

      const errMsg =
        error.response?.data?.message ||
        error.message ||
        "Something is wrong";

      alert(`❌ Error: ${errMsg}`);

    }
  };

  return (

    <div className="
      w-full
      text-white
      animate-fadeIn
    ">

      {/* Badges */}
      <div className="flex justify-center mb-5">

        <span className="
          flex items-center gap-2
          px-4 py-1.5
          rounded-full
          text-xs
          font-semibold
          tracking-wide
          text-red-400
          bg-red-500/10
          border
          border-red-500/20
        ">

          <span className="
            w-2
            h-2
            bg-red-500
            rounded-full
            animate-pulse
          "></span>

          SoftNova Attendance Portal

        </span>

      </div>

      {/* Heading */}
      <div className="text-center mb-8">

        <h2 className="
          text-3xl
          md:text-4xl
          font-bold
          tracking-tight
        ">

          Student Attendance

          <span className="text-red-500">
            {" "}Form
          </span>

        </h2>

        <p className="
          text-gray-400
          text-sm
          mt-3
        ">
          Submit daily student attendance records securely
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        <InputField
          label="Student Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
        />

        <InputField
          label="Student ID"
          name="studentId"
          value={formData.studentId}
          onChange={handleChange}
        />

        <InputField
          label="Teacher Name"
          name="teacherName"
          value={formData.teacherName}
          onChange={handleChange}
        />

        {/* Course Selection */}
        <select
          name="courseName"
          value={formData.courseName}
          onChange={handleChange}
          required
          className="
            w-full
            px-5
            py-4
            rounded-2xl
            bg-white/10
            border
            border-white/20
            text-white
            outline-none
            focus:border-red-500
            focus:ring-2
            focus:ring-red-500/20
          "
        >

          <option value="" className="text-gray-500 bg-white">
            Select Course
          </option>

          <option value="Complete HTML CSS and JavaScript" className="text-black bg-white">
            Complete HTML CSS and JavaScript
          </option>

          <option value="Python for Data Science" className="text-black bg-white">
            Python With Artificial Intelligence
          </option>

          <option value="React.js Development" className="text-black bg-white">
            React.js With Tailwind CSS Development
          </option>

          <option value="Tailwind CSS Development" className="text-black bg-white">
            Computer Basic Skills With Microsoft Office
          </option>

          <option value="React Native App Development" className="text-black bg-white">
            React Native App Development
          </option>

        </select>

        {/* Attendance Date */}
        <InputField
          label="Attendance Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
        />

        {/* Attendance Time */}
        <div className="w-full">

          <label className="
            block
            text-sm
            font-medium
            text-gray-300
            mb-2
          ">
            Attendance Time
          </label>

          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="
              w-full
              px-5
              py-4
              rounded-2xl
              bg-white/10
              border
              border-white/20
              text-white
              outline-none
              focus:border-red-500
              focus:ring-2
              focus:ring-red-500/20
              [color-scheme:dark]
            "
          />

          {formData.date === getCurrentDate() && (
            <p className="text-xs text-green-400 mt-2">
              ✓ Current date selected — current time automatically added.
            </p>
          )}

        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="
            group
            relative
            w-full
            mt-5
            py-3.5
            rounded-xl
            font-semibold
            tracking-wide
            overflow-hidden
            bg-gradient-to-r
            from-red-500
            to-orange-500
            hover:shadow-[0_0_30px_rgba(255,76,76,0.4)]
            transition-all
            duration-300
            active:scale-95
          "
        >

          <span className="relative z-10">
            Submit Attendance
          </span>

        </button>

      </form>

    </div>

  );
}
