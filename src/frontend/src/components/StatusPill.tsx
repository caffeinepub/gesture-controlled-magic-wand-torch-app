import { Badge } from '@/components/ui/badge';

interface StatusPillProps {
  label: string;
  value: string;
  variant: 'active' | 'inactive' | 'neutral';
}

export default function StatusPill({ label, value, variant }: StatusPillProps) {
  const variantStyles = {
    active: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-200 border-amber-500/50',
    inactive: 'bg-muted/50 text-muted-foreground border-border',
    neutral: 'bg-accent/50 text-accent-foreground border-accent',
  };

  return (
    <Badge variant="outline" className={`px-3 py-1.5 ${variantStyles[variant]}`}>
      <span className="text-xs font-medium">
        {label}: <span className="font-bold">{value}</span>
      </span>
    </Badge>
  );
}
