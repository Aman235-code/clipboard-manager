/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { Copy, Check, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Modal from "./Modal";

const ClipboardCard = ({ content, onDelete, index }) => {
  const [copied, setCopied] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Copied!");
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    onDelete();
    toast.success("Deleted!");
    setShowDeleteModal(false);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.05 }}
      className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg shadow-md hover:shadow-xl transition relative break-words"
    >
      <p className="text-gray-800 dark:text-gray-100">{content}</p>

      {/* Action buttons */}
      <div className="absolute top-2 right-2 flex gap-2">
        <button
          onClick={handleCopy}
          className="text-gray-500 hover:text-blue-500"
          title="Copy"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
        <button
          onClick={handleDelete}
          className="text-gray-500 hover:text-red-500"
          title="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
      {showDeleteModal && (
        <Modal
          message="Delete this clipboard item?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </motion.div>
  );
};

export default ClipboardCard;
