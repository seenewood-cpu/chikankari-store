"use client";

import { useState, useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import { Save, Check, Globe, DollarSign, Mail } from "lucide-react";
import { fetchSettings, updateSetting } from "@/lib/db";

export default function SettingsPage() {
  const isLoading = useAdminStore((s) => s.isLoading);
  const loadAll = useAdminStore((s) => s.loadAll);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    storeName: "Noor",
    storeTagline: "Authentic Lucknowi Chikankari",
    storeEmail: "hello@noorchikankari.com",
    supportEmail: "support@noorchikankari.com",
    defaultCurrency: "USD",
    defaultLanguage: "en",
    shippingFreeOver: 300,
    returnDays: 14,
    timezone: "IST",
  });

  useEffect(() => {
    loadAll();
    fetchSettings().then((data) => {
      if (data.storeName) setSettings((s) => ({ ...s, ...data } as typeof s));
    });
  }, [loadAll]);

  const handleSave = async () => {
    setSaving(true);
    await Promise.all([
      updateSetting("storeName", settings.storeName),
      updateSetting("storeTagline", settings.storeTagline),
      updateSetting("storeEmail", settings.storeEmail),
      updateSetting("supportEmail", settings.supportEmail),
      updateSetting("defaultCurrency", settings.defaultCurrency),
      updateSetting("defaultLanguage", settings.defaultLanguage),
      updateSetting("shippingFreeOver", settings.shippingFreeOver),
      updateSetting("returnDays", settings.returnDays),
      updateSetting("timezone", settings.timezone),
    ]);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-charcoal-light">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold text-charcoal">Settings</h1>
        <p className="text-sm text-charcoal-light mt-1">
          Configure your store settings
        </p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 text-sm rounded">
          <Check className="h-4 w-4" />
          Settings saved successfully
        </div>
      )}

      {/* Store Details */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="h-5 w-5 text-gold" />
          <h2 className="font-heading text-lg text-charcoal">Store Details</h2>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Store Name
              </label>
              <input
                value={settings.storeName}
                onChange={(e) =>
                  setSettings({ ...settings, storeName: e.target.value })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Tagline
              </label>
              <input
                value={settings.storeTagline}
                onChange={(e) =>
                  setSettings({ ...settings, storeTagline: e.target.value })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Mail className="h-5 w-5 text-gold" />
          <h2 className="font-heading text-lg text-charcoal">
            Email Settings
          </h2>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Store Email
              </label>
              <input
                type="email"
                value={settings.storeEmail}
                onChange={(e) =>
                  setSettings({ ...settings, storeEmail: e.target.value })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) =>
                  setSettings({ ...settings, supportEmail: e.target.value })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Commerce */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="h-5 w-5 text-gold" />
          <h2 className="font-heading text-lg text-charcoal">
            Commerce Settings
          </h2>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Default Currency
              </label>
              <select
                value={settings.defaultCurrency}
                onChange={(e) =>
                  setSettings({ ...settings, defaultCurrency: e.target.value })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              >
                <option value="USD">USD — $</option>
                <option value="GBP">GBP — £</option>
                <option value="AED">AED — د.إ</option>
                <option value="SAR">SAR — ﷼</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Free Shipping Over
              </label>
              <input
                type="number"
                value={settings.shippingFreeOver}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    shippingFreeOver: Number(e.target.value),
                  })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Return Window (days)
              </label>
              <input
                type="number"
                value={settings.returnDays}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    returnDays: Number(e.target.value),
                  })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">
                Support Timezone
              </label>
              <select
                value={settings.timezone}
                onChange={(e) =>
                  setSettings({ ...settings, timezone: e.target.value })
                }
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              >
                <option value="IST">IST (India)</option>
                <option value="EST">EST (US East)</option>
                <option value="GMT">GMT (UK)</option>
                <option value="GST">GST (Gulf)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-charcoal text-ivory px-6 py-2.5 text-sm hover:bg-charcoal-light transition-colors disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
