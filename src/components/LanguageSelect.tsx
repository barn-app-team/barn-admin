import React, { useState } from "react";

const LanguageSelect: React.FC = () => {
  const languages = [
    { code: "ENG", name: "English", flag: "🇺🇸" },
    { code: "FRA", name: "French", flag: "🇫🇷" },
    { code: "ESP", name: "Spanish", flag: "🇪🇸" },
  ];

  const [selectedLanguage, setSelectedLanguage] = useState("ENG");

  const handleLanguageChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedLanguage(event.target.value);
  };

  return (
    <div>
      <select
        value={selectedLanguage}
        onChange={handleLanguageChange}
        className="border rounded-lg p-2"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.flag} {lang.code}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelect;
