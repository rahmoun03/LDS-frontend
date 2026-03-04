import React, { useState, useEffect } from "react";
import Select from "react-select";

const LanguageSelector = ({ allLanguages, onSave, closeModal, isLoading, preselected = [] }) => {
	const options = allLanguages.map(lang => ({
	  value: lang,
	  label: lang
	}));

	const [selected, setSelected] = useState([]);

	useEffect(() => {
	  setSelected(preselected.map(lang => ({ value: lang, label: lang })));
	}, [preselected]);

	const handleSave = async () => {
	  onSave(selected.map(s => s.value));
	};

	return (
	  <div className="font-[Montserrat]">
		<label className="block text-sm font-semibold text-gray-700 mb-2">
		  Select Languages
		</label>

		<Select
		  isMulti
		  options={options}
		  value={selected}
		  onChange={setSelected}
		  className="react-select-container no-scrollbar"
		  classNamePrefix="react-select"
		  placeholder="Add or remove languages..."
		  isSearchable
		/>

		<div className="flex justify-end gap-3 mt-6">
		  <button
			type="button"
			onClick={closeModal}
			className="px-5 py-2 rounded-lg text-gray-600 font-medium bg-gray-100 hover:bg-gray-200 transition"
		  >
			Cancel
		  </button>

		  <button
			onClick={handleSave}
			disabled={isLoading}
			className={`px-5 py-2 rounded-lg font-bold text-white transition ${
			  isLoading
				? "bg-gray-400 cursor-not-allowed"
				: "bg-primary-500 hover:bg-[#E04B00] shadow-md"
			}`}
		  >
			{isLoading ? "Saving..." : "Save"}
		  </button>
		</div>
	  </div>
	);
};

export default LanguageSelector;
