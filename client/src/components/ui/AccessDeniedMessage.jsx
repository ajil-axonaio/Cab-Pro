// src/components/ui/AccessDeniedMessage.jsx
import React from 'react';
import { Button } from './Button/Button';

/**
 * AccessDeniedMessage Component
 * 
 * A reusable component for displaying access denied messages with consistent styling
 * and dark mode support using design system tokens.
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - The main title text
 * @param {string} props.message - The descriptive message
 * @param {string} props.buttonText - Text for the action button
 * @param {Function} props.onButtonClick - Handler for button click
 * @param {string} [props.icon] - Optional icon to display
 */
export function AccessDeniedMessage({ 
  title = "Access Denied", 
  message = "You need to be logged in to access this page.",
  buttonText = "Go to Login",
  onButtonClick,
  icon = "🔒"
}) {
  return (
    <div 
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: 'var(--app-bg-primary)' }}
    >
      <div 
        className="text-center p-8 rounded-2xl shadow-lg max-w-md w-full mx-4"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--radius-2xl)',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        {/* Icon */}
        <div 
          className="text-6xl mb-4"
          role="img" 
          aria-label="Access denied icon"
        >
          {icon}
        </div>

        {/* Title */}
        <h2 
          className="text-2xl font-bold mb-4"
          style={{
            color: 'var(--text-primary)',
            fontSize: 'var(--text-2xl)',
            fontWeight: 'var(--font-bold)',
            marginBottom: 'var(--space-4)'
          }}
        >
          {title}
        </h2>

        {/* Message */}
        <p 
          className="mb-6"
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-base)',
            marginBottom: 'var(--space-6)',
            lineHeight: 'var(--leading-relaxed)'
          }}
        >
          {message}
        </p>

        {/* Action Button */}
        {onButtonClick && (
          <Button 
            onClick={onButtonClick}
            variant="primary"
            size="lg"
            className="w-full"
          >
            {buttonText}
          </Button>
        )}
      </div>
    </div>
  );
}
