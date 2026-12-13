import React from 'react';
import { PRIORITY_STYLES } from '../../utils/constants';

const IssuePriorityBadge = ({ priority }) => {
  const style = PRIORITY_STYLES[priority] || PRIORITY_STYLES.Medium;

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${style.bg} ${style.text} ${style.border}`}
    >
      {priority}
    </span>
  );
};

export default IssuePriorityBadge;