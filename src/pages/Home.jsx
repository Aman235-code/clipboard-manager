/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { Clipboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import ClipboardCard from "../components/ClipboardCard";
import Modal from "../components/Modal";

const LOCAL_KEY = "clipboard_items";

const Home = () => {
  const [items, setItems] = useState([]);
  const [showClearModal, setShowClearModal] = useState(false);
  const isFirstLoad = useRef(true); // 💡 To prevent overwriting on first mount

  // Load from localStorage once on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch (err) {
      console.error("Error parsing localStorage data:", err);
    }
  }, []);

  // Save to localStorage on items change, but skip on first load
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  }, [items]);

  // Listen to clipboard paste
  useEffect(() => {
    const listener = async (e) => {
      const text = e.clipboardData?.getData("text/plain");
      if (text) {
        const newItem = { id: Date.now(), content: text };
        setItems((prev) => [newItem, ...prev]);
        toast.success("Copied to Clipboard Manager!");
      }
    };
    document.addEventListener("paste", listener);
    return () => document.removeEventListener("paste", listener);
  }, []);

  const clearAll = () => {
    setShowClearModal(true);
  };

  const confirmClear = () => {
    setItems([]);
    toast.success("Clipboard cleared!");
    setShowClearModal(false);
  };
  const cancelClear = () => {
    setShowClearModal(false);
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Deleted!");
  };

  return (
    <motion.div
      className="max-w-3xl mx-auto py-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Clipboard className="w-6 h-6" /> Clipboard Manager
          </h1>
          <button
            onClick={clearAll}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition w-full sm:w-auto"
          >
            Clear All
          </button>
        </motion.div>

        {/* Clipboard Items */}
        <motion.div layout className="grid gap-4">
          <AnimatePresence>
            {items.length === 0 ? (
              <motion.p
                className="text-gray-500 dark:text-gray-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Nothing copied yet. Try copying some text!
              </motion.p>
            ) : (
              items.map((item, index) => (
                <ClipboardCard
                  key={item.id}
                  content={item.content}
                  onDelete={() => deleteItem(item.id)}
                  index={index}
                />
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      {showClearModal && (
        <Modal
          message="Clear all clipboard items?"
          onConfirm={confirmClear}
          onCancel={cancelClear}
        />
      )}
    </motion.div>
  );
};

export default Home;
