import React, { useState } from "react";

function Dietform() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("male");
  const [toAchieve, setToAchieve] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can send data to your backend API
    console.log({ height, weight, gender, toAchieve });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-indigo-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Get Your Diet Plan
        </h2>

        {/* Height */}
        <div>
          <label
            htmlFor="height"
            className="block text-gray-700 font-medium mb-2"
          >
            Height (cm)
          </label>
          <input
            type="number"
            min={0}
            id="height"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            required
          />
        </div>

        {/* Weight */}
        <div>
          <label
            htmlFor="weight"
            className="block text-gray-700 font-medium mb-2"
          >
            Weight (kg)
          </label>
          <input
            type="number"
            min={0}
            id="weight"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            required
          />
        </div>

        {/* Gender */}
        <div>
          <label
            htmlFor="gender"
            className="block text-gray-700 font-medium mb-2"
          >
            Gender
          </label>
          <select
            id="gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* Goal / To Achieve */}
        <div>
          <label
            htmlFor="toAchieve"
            className="block text-gray-700 font-medium mb-2"
          >
            Goal
          </label>
          <select
            id="toAchieve"
            value={toAchieve}
            onChange={(e) => setToAchieve(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            required
          >
            <option value="">Select your goal</option>
            <option value="weight-loss">Weight Loss</option>
            <option value="muscle-gain">Muscle Gain</option>
            <option value="maintain">Maintain Weight</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition duration-200"
        >
          Get Diet Plan
        </button>
      </form>
    </div>
  );
}

export default Dietform;
