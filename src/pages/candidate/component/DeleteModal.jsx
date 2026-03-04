import React, { useState } from "react";
import { X } from "lucide-react";

const DeleteModal = ({ title, items, onClose, onSubmit, getLabel }) => {
  const [selectedItems, setSelectedItems] = useState(new Set());

  const toggleSelect = (item) => {
    const updated = new Set(selectedItems);
    if (updated.has(item)) {
      updated.delete(item);
    } else {
      updated.add(item);
    }
    setSelectedItems(updated);
  };

  const handleSubmit = () => {
    const updatedList = items.filter((item) => !selectedItems.has(item));
    onSubmit(updatedList); // send new list back to parent
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-500 hover:text-black" />
          </button>
        </div>

        {/* List */}
        <div className="max-h-60 overflow-y-auto space-y-2">
          {items.length > 0 ? (
            items.map((item, index) => (
              <label
                key={index}
                className="flex items-center space-x-3 p-2 rounded hover:bg-gray-100"
              >
                <input
                  type="checkbox"
                  checked={selectedItems.has(item)}
                  onChange={() => toggleSelect(item)}
                  className="h-4 w-4 text-orange-500"
                />
                <span>{getLabel(item)}</span>
              </label>
            ))
          ) : (
            <p className="text-gray-500">No items available.</p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Delete Selected
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
