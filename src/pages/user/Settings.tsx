import { motion } from "framer-motion";
import React from "react";

import {
  Settings as SettingsIcon,
  User,
  Lock,
  Bell,
  Globe,
  Palette,
} from "lucide-react";

function MySettings() {
  const settingsSections = [
    {
      title: "Profile Settings",
      icon: User,
      settings: [
        { name: "Name", value: "John Photographer" },
        { name: "Email", value: "john@photography.com" },
        { name: "Phone", value: "+1 234 567 8900" },
      ],
    },
    {
      title: "Security",
      icon: Lock,
      settings: [
        { name: "Password", value: "••••••••" },
        { name: "Two-factor Authentication", value: "Enabled" },
        { name: "Login History", value: "View" },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      settings: [
        { name: "Email Notifications", value: "Enabled" },
        { name: "SMS Notifications", value: "Disabled" },
        { name: "Browser Notifications", value: "Enabled" },
      ],
    },
    {
      title: "Website",
      icon: Globe,
      settings: [
        { name: "Site Title", value: "Professional Photography" },
        { name: "SEO Settings", value: "Configure" },
        { name: "Social Media Links", value: "Manage" },
      ],
    },
    {
      title: "Appearance",
      icon: Palette,
      settings: [
        { name: "Theme", value: "Light" },
        { name: "Color Scheme", value: "Default" },
        { name: "Font Size", value: "Medium" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between py-6">
          <div className="flex items-center">
            <SettingsIcon className="h-6 w-6 text-gray-400 mr-2" />
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {settingsSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white shadow rounded-lg overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <section.icon className="h-6 w-6 text-indigo-600 mr-2" />
                  <h3 className="text-lg font-medium text-gray-900">
                    {section.title}
                  </h3>
                </div>
                <div className="space-y-4">
                  {section.settings.map((setting) => (
                    <div
                      key={setting.name}
                      className="flex items-center justify-between py-3 border-t border-gray-200"
                    >
                      <div className="text-sm font-medium text-gray-500">
                        {setting.name}
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-900 mr-4">
                          {setting.value}
                        </span>
                        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                          Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MySettings;
