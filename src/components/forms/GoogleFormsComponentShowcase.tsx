'use client';

import React from 'react';
import { spacing, colors, typography } from '@/lib/constants';
import { useTheme } from '@/context/ThemeContext';
import { getThemeColors } from '@/lib/utils';
import {
  GoogleFormsLayout,
  GoogleFormsQuestionCard,
  GoogleFormsInput,
  GoogleFormsTextarea,
  GoogleFormsSelect,
  GoogleFormsButton,
  GoogleFormsDashboard,
} from './index-google-forms';

/**
 * Component Showcase Page
 * 
 * Displays all Google Forms inspired components with examples
 * Use this page to preview and test all components
 * 
 * Route: /showcase (optional)
 */
export function GoogleFormsComponentShowcase() {
  const { isDark, toggleTheme } = useTheme();
  const themeColors = getThemeColors(isDark);
  const [activeTab, setActiveTab] = React.useState('inputs');
  const [formData, setFormData] = React.useState({
    textInput: '',
    textArea: '',
    select: '',
  });

  const SectionHeading = ({ title }: { title: string }) => (
    <div style={{ marginBottom: spacing[6], marginTop: spacing[8] }}>
      <h2
        style={{
          fontSize: typography.sizes['2xl'],
          fontWeight: typography.weights.bold,
          color: themeColors.text.primary,
          marginBottom: spacing[2],
        }}
      >
        {title}
      </h2>
      <div
        style={{
          height: '2px',
          background: `linear-gradient(to right, ${colors.primary}, transparent)`,
          width: '100px',
        }}
      />
    </div>
  );

  const ComponentBox = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div
      style={{
        backgroundColor: themeColors.card,
        borderRadius: '12px',
        padding: spacing[6],
        marginBottom: spacing[6],
        border: `1px solid ${themeColors.border}`,
      }}
    >
      <h3
        style={{
          fontSize: typography.sizes.base,
          fontWeight: typography.weights.semibold,
          color: themeColors.text.secondary,
          marginBottom: spacing[4],
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );

  return (
    <div style={{ backgroundColor: themeColors.background, minHeight: '100vh' }}>
      {/* Header */}
      <div
        style={{
          backgroundColor: themeColors.card,
          borderBottom: `1px solid ${themeColors.border}`,
          padding: `${spacing[6]}`,
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1
              style={{
                fontSize: typography.sizes['3xl'],
                fontWeight: typography.weights.bold,
                color: themeColors.text.primary,
              }}
            >
              Google Forms UI Components
            </h1>
            <button
              onClick={toggleTheme}
              style={{
                padding: `${spacing[2]} ${spacing[4]}`,
                backgroundColor: colors.primary,
                border: 'none',
                borderRadius: '8px',
                color: '#FFFFFF',
                cursor: 'pointer',
                fontFamily: typography.font,
              }}
            >
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: `${spacing[8]} ${spacing[4]}` }}>
        {/* Inputs Section */}
        <SectionHeading title="Form Inputs" />

        <ComponentBox title="Text Input">
          <GoogleFormsInput
            label="Basic Input"
            placeholder="Enter some text"
            value={formData.textInput}
            onChange={(e) => setFormData({ ...formData, textInput: e.target.value })}
          />
        </ComponentBox>

        <ComponentBox title="Input with Error">
          <GoogleFormsInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            error="Please enter a valid email"
            required
          />
        </ComponentBox>

        <ComponentBox title="Input with Help Text">
          <GoogleFormsInput
            label="Password"
            type="password"
            placeholder="Enter password"
            helpText="Minimum 8 characters including numbers and symbols"
            required
          />
        </ComponentBox>

        {/* Textarea Section */}
        <SectionHeading title="Textarea" />

        <ComponentBox title="Multi-line Input">
          <GoogleFormsTextarea
            label="Message"
            placeholder="Type your message here..."
            value={formData.textArea}
            onChange={(e) => setFormData({ ...formData, textArea: e.target.value })}
          />
        </ComponentBox>

        <ComponentBox title="Textarea with Error">
          <GoogleFormsTextarea
            label="Feedback"
            placeholder="Please provide detailed feedback"
            error="Feedback must be at least 20 characters"
            required
          />
        </ComponentBox>

        {/* Select Section */}
        <SectionHeading title="Select/Dropdown" />

        <ComponentBox title="Basic Select">
          <GoogleFormsSelect
            label="Choose an option"
            value={formData.select}
            onChange={(e) => setFormData({ ...formData, select: e.target.value })}
            options={[
              { value: 'option1', label: 'Option 1' },
              { value: 'option2', label: 'Option 2' },
              { value: 'option3', label: 'Option 3' },
            ]}
          />
        </ComponentBox>

        <ComponentBox title="Select with Required">
          <GoogleFormsSelect
            label="Category"
            options={[
              { value: 'general', label: 'General' },
              { value: 'support', label: 'Support' },
              { value: 'sales', label: 'Sales' },
            ]}
            required
          />
        </ComponentBox>

        {/* Buttons Section */}
        <SectionHeading title="Buttons" />

        <ComponentBox title="Button Variants">
          <div style={{ display: 'flex', gap: spacing[4], flexWrap: 'wrap' }}>
            <GoogleFormsButton variant="primary">Primary</GoogleFormsButton>
            <GoogleFormsButton variant="secondary">Secondary</GoogleFormsButton>
            <GoogleFormsButton variant="outline">Outline</GoogleFormsButton>
            <GoogleFormsButton variant="ghost">Ghost</GoogleFormsButton>
          </div>
        </ComponentBox>

        <ComponentBox title="Button Sizes">
          <div style={{ display: 'flex', gap: spacing[4], alignItems: 'center', flexWrap: 'wrap' }}>
            <GoogleFormsButton size="sm">Small</GoogleFormsButton>
            <GoogleFormsButton size="md">Medium</GoogleFormsButton>
            <GoogleFormsButton size="lg">Large</GoogleFormsButton>
          </div>
        </ComponentBox>

        <ComponentBox title="Button States">
          <div style={{ display: 'flex', gap: spacing[4], flexWrap: 'wrap' }}>
            <GoogleFormsButton variant="primary">Normal</GoogleFormsButton>
            <GoogleFormsButton variant="primary" disabled>
              Disabled
            </GoogleFormsButton>
            <GoogleFormsButton variant="primary" loading>
              Loading...
            </GoogleFormsButton>
          </div>
        </ComponentBox>

        {/* Question Cards Section */}
        <SectionHeading title="Question Cards" />

        <ComponentBox title="Basic Question Card">
          <GoogleFormsQuestionCard id="demo-q1" questionNumber={1}>
            <GoogleFormsInput
              label="Question 1: What is your name?"
              placeholder="Enter your name"
            />
          </GoogleFormsQuestionCard>
        </ComponentBox>

        <ComponentBox title="Active Question Card">
          <GoogleFormsQuestionCard id="demo-q2" questionNumber={2} isActive={true}>
            <GoogleFormsInput
              label="Question 2: How are you today?"
              placeholder="Share your feelings"
            />
          </GoogleFormsQuestionCard>
        </ComponentBox>

        <ComponentBox title="Question Card with Actions">
          <GoogleFormsQuestionCard
            id="demo-q3"
            questionNumber={3}
            onDuplicate={() => alert('Question duplicated')}
            onDelete={() => alert('Question deleted')}
          >
            <GoogleFormsTextarea label="Question 3: Tell us more" />
          </GoogleFormsQuestionCard>
        </ComponentBox>

        {/* Color Palette Section */}
        <SectionHeading title="Color Palette" />

        <ComponentBox title="Google Forms Colors">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: spacing[4] }}>
            {[
              { label: 'Primary', value: colors.primary },
              { label: 'Primary Hover', value: colors.primaryHover },
              { label: 'Primary Light', value: colors.primaryLight },
              { label: 'Primary Border', value: colors.primaryBorder },
              { label: 'Success', value: colors.success },
              { label: 'Error', value: colors.error },
              { label: 'Warning', value: colors.warning },
            ].map((color) => (
              <div key={color.label}>
                <div
                  style={{
                    width: '100%',
                    height: '100px',
                    backgroundColor: color.value,
                    borderRadius: '8px',
                    marginBottom: spacing[2],
                    border: `1px solid ${themeColors.border}`,
                  }}
                />
                <div
                  style={{
                    fontSize: typography.sizes.sm,
                    fontWeight: typography.weights.semibold,
                    color: themeColors.text.primary,
                  }}
                >
                  {color.label}
                </div>
                <div
                  style={{
                    fontSize: typography.sizes.xs,
                    color: themeColors.text.secondary,
                    fontFamily: 'monospace',
                  }}
                >
                  {color.value}
                </div>
              </div>
            ))}
          </div>
        </ComponentBox>

        {/* Code Examples */}
        <SectionHeading title="Usage Examples" />

        <ComponentBox title="Basic Form">
          <pre
            style={{
              backgroundColor: themeColors.background,
              padding: spacing[4],
              borderRadius: '8px',
              overflow: 'auto',
              fontSize: typography.sizes.xs,
              color: themeColors.text.primary,
              fontFamily: 'monospace',
            }}
          >
{`<GoogleFormsLayout formTitle="My Form">
  <GoogleFormsQuestionCard id="q1">
    <GoogleFormsInput label="Your Name" />
  </GoogleFormsQuestionCard>
  <GoogleFormsButton variant="primary">
    Submit
  </GoogleFormsButton>
</GoogleFormsLayout>`}
          </pre>
        </ComponentBox>

        <ComponentBox title="Form with Validation">
          <pre
            style={{
              backgroundColor: themeColors.background,
              padding: spacing[4],
              borderRadius: '8px',
              overflow: 'auto',
              fontSize: typography.sizes.xs,
              color: themeColors.text.primary,
              fontFamily: 'monospace',
            }}
          >
{`<GoogleFormsInput
  label="Email"
  type="email"
  error={errors.email}
  helpText="We'll never share"
  required
/>`}
          </pre>
        </ComponentBox>

        {/* Features */}
        <SectionHeading title="Features" />

        <ComponentBox title="✨ Included Features">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing[4] }}>
            {[
              '✅ Google Forms Design',
              '✅ Purple Color Palette',
              '✅ Dark Mode Support',
              '✅ Responsive Layout',
              '✅ Smooth Animations',
              '✅ Form Validation',
              '✅ Accessible Controls',
              '✅ TypeScript Support',
              '✅ Material Design 3',
              '✅ Soft Shadows',
              '✅ Touch-Friendly',
              '✅ Component-Based',
            ].map((feature) => (
              <div
                key={feature}
                style={{
                  fontSize: typography.sizes.base,
                  color: themeColors.text.primary,
                  padding: spacing[2],
                }}
              >
                {feature}
              </div>
            ))}
          </div>
        </ComponentBox>

        {/* Footer */}
        <div style={{ marginTop: spacing[12], paddingTop: spacing[8], borderTop: `1px solid ${themeColors.border}` }}>
          <p
            style={{
              textAlign: 'center',
              color: themeColors.text.secondary,
              fontSize: typography.sizes.sm,
            }}
          >
            Google Forms Inspired UI Components • Built with React, Next.js, and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}
