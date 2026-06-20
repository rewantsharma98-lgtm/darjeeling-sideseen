import React from 'react';
import { ShieldCheck, Loader2, Compass, CheckCircle2 } from 'lucide-react';

const StatusBadge = ({ status }) => {
  const getStatusConfig = () => {
    switch (status?.toLowerCase()) {
      case 'searching for local guide...':
      case 'searching':
        return {
          bgClass: 'badge-warning',
          text: 'Searching for local guide...',
          icon: <Loader2 size={13} className="animate-spin" />
        };
      case 'guide assigned':
      case 'assigned':
        return {
          bgClass: 'badge-success',
          text: 'Guide Assigned',
          icon: <ShieldCheck size={13} />
        };
      case 'guide is arriving':
      case 'arriving':
        return {
          bgClass: 'badge-info',
          text: 'Guide is arriving',
          icon: <Loader2 size={13} className="animate-spin" />
        };
      case 'journey in progress':
      case 'in progress':
        return {
          bgClass: 'badge-info pulse-soft',
          text: 'Journey in progress',
          icon: <Compass size={13} className="animate-spin" style={{ animationDuration: '4s' }} />
        };
      case 'ride completed':
      case 'completed':
        return {
          bgClass: 'badge-success',
          text: 'Ride Completed',
          icon: <CheckCircle2 size={13} />
        };
      default:
        return {
          bgClass: 'badge-accent',
          text: status || 'Unknown',
          icon: null
        };
    }
  };

  const { bgClass, text, icon } = getStatusConfig();

  return (
    <span className={`badge ${bgClass} flex items-center justify-center gap-1`}>
      {icon}
      <span>{text}</span>
    </span>
  );
};

export default StatusBadge;
