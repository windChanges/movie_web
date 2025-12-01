import React from "react";
import { data } from "react-router-dom";
import {memo} from "react"
const Fruit = (props) => {
  const {fruits,onDelete } = props;
  return (
    <div>
      <div className="max-w-3xl mx-auto my-6">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 shadow-sm rounded-lg bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {fruits.map((fruit) => (
                <tr key={fruit.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {fruit.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {fruit.name}
                  </td>
                  <td>
                    <button className="text-white bg-red-500 py-3 px-3 rounded-2xl"
                        onClick={()=>onDelete(fruit.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Small helper: empty state */}
        {fruits.length === 0 && (
          <p className="mt-4 text-center text-sm text-gray-500">
            No data to display.
          </p>
        )}
      </div>
    </div>
  );
};

export default memo(Fruit);
