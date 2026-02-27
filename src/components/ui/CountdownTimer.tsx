import React, { useEffect, useState } from 'react';
interface CountdownTimerProps {
  targetDate: string;
  className?: string;
  onExpire?: () => void;
}
export function CountdownTimer({
  targetDate,
  className = '',
  onExpire
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isExpired, setIsExpired] = useState(false);
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      if (difference <= 0) {
        setIsExpired(true);
        setTimeLeft('00:00:00');
        if (onExpire) onExpire();
        return;
      }
      const hours = Math.floor(difference / (1000 * 60 * 60) % 24);
      const minutes = Math.floor(difference / 1000 / 60 % 60);
      const seconds = Math.floor(difference / 1000 % 60);
      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate, onExpire]);
  return (
    <span
      className={`font-mono ${isExpired ? 'text-destructive' : 'text-foreground'} ${className}`}>

      {timeLeft}
    </span>);

}