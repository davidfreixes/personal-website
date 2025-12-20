"use client";

import { useRouter } from "next/router";
import { useState, useRef, useEffect } from "react";
import { ES, GB, FR, DE } from "country-flag-icons/react/3x2";

interface Language {
  code: string;
  name: string;
  FlagComponent: React.ComponentType<{ className?: string; title?: string }>;
}

const LANGUAGES: Language[] = [
  {
    code: "es",
    name: "Español",
    FlagComponent: ES,
  },
  {
    code: "en",
    name: "English",
    FlagComponent: GB,
  },
  {
    code: "fr",
    name: "Français",
    FlagComponent: FR,
  },
  {
    code: "de",
    name: "Deutsch",
    FlagComponent: DE,
  },
];

interface LanguageSwitcherProps {
  isMobile?: boolean;
  isScrolled?: boolean;
}

export default function LanguageSwitcher({ isMobile = false, isScrolled = false }: LanguageSwitcherProps) {
  const router = useRouter();
  const { locale, asPath } = router;
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = LANGUAGES.find((lang) => lang.code === locale) || LANGUAGES[0];
  const CurrentFlag = currentLanguage.FlagComponent;

  const changeLanguage = (newLocale: string) => {
    // Persist language preference in cookie
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${
      60 * 60 * 24 * 365
    }; SameSite=Lax;`;

    // Change locale while keeping the same path
    router.push(asPath, asPath, { locale: newLocale });
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (isMobile) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer flex items-center gap-2 px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors duration-200 text-white font-medium border border-white/30 w-full justify-center"
          aria-label="Change language"
          aria-expanded={isOpen}
        >
          <CurrentFlag className="w-6 h-4 rounded-sm object-cover" title={currentLanguage.name} />
          <span className="text-base font-semibold">{currentLanguage.name}</span>
          <svg
            className={`w-5 h-5 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute bottom-full left-0 right-0 mb-2 w-full bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
            {LANGUAGES.map((language) => {
              const Flag = language.FlagComponent;
              return (
                <button
                  key={language.code}
                  onClick={() => changeLanguage(language.code)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-200 ${
                    locale === language.code
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-700 hover:bg-gray-100"
                  }`}
                >
                  <Flag className="w-6 h-4 rounded-sm object-cover" title={language.name} />
                  <span className="font-medium">{language.name}</span>
                  {locale === language.code && (
                    <svg
                      className="w-5 h-5 ml-auto text-indigo-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Styles adaptados para header transparente y scrolled
  const buttonClasses = isScrolled
    ? "bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 glow-border shadow-sm"
    : "bg-white/10 backdrop-blur-sm hover:bg-white/20 text-slate-800 glow-border shadow-lg";

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`cursor-pointer flex items-center gap-2.5 px-3.5 py-2 rounded-lg transition-all duration-200 font-medium ${buttonClasses}`}
        aria-label="Change language"
        aria-expanded={isOpen}
      >
        <CurrentFlag className="w-5 h-3.5 rounded-sm object-cover flex-shrink-0" title={currentLanguage.name} />
        <span className="text-sm font-semibold hidden lg:inline whitespace-nowrap">
          {currentLanguage.name}
        </span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 flex-shrink-0 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
          {LANGUAGES.map((language) => {
            const Flag = language.FlagComponent;
            return (
              <button
                key={language.code}
                onClick={() => changeLanguage(language.code)}
                className={`cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-200 ${
                  locale === language.code
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-700 hover:bg-gray-100"
                }`}
              >
                <Flag className="w-6 h-4 rounded-sm object-cover flex-shrink-0" title={language.name} />
                <span className="font-medium flex-1">{language.name}</span>
                {locale === language.code && (
                  <svg
                    className="w-5 h-5 text-indigo-600 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

