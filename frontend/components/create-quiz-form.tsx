'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Check, CirclePlus, LoaderCircle, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
  type UseFormWatch,
  useFieldArray,
  useForm,
} from 'react-hook-form';
import { z } from 'zod';
import { quizApi } from '@/services/api';
import type { CreateQuizPayload } from '@/services/types';

const optionSchema = z.object({
  id: z.string(),
  text: z.string(),
  isCorrect: z.boolean(),
});

const questionSchema = z
  .object({
    text: z.string().trim().min(1, 'Enter the question').max(500),
    type: z.enum(['boolean', 'input', 'checkbox']),
    booleanAnswer: z.boolean(),
    inputAnswer: z.string().max(500),
    options: z.array(optionSchema),
  })
  .superRefine((question, context) => {
    if (question.type === 'input' && !question.inputAnswer.trim()) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['inputAnswer'],
        message: 'Enter the correct answer',
      });
    }

    if (question.type === 'checkbox') {
      const filled = question.options.map((option) => option.text.trim()).filter(Boolean);
      if (filled.length < 2) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['options'],
          message: 'Add at least two options',
        });
      }
      if (new Set(filled.map((option) => option.toLocaleLowerCase())).size !== filled.length) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['options'],
          message: 'Options must be unique',
        });
      }
      if (!question.options.some((option) => option.isCorrect && option.text.trim())) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['options'],
          message: 'Mark at least one correct option',
        });
      }
    }
  });

const quizSchema = z.object({
  title: z.string().trim().min(1, 'Enter a quiz title').max(160),
  questions: z.array(questionSchema).min(1, 'Add at least one question').max(50),
});

type QuizFormValues = z.infer<typeof quizSchema>;
type FormQuestion = QuizFormValues['questions'][number];

function defaultQuestion(): FormQuestion {
  return {
    text: '',
    type: 'boolean',
    booleanAnswer: true,
    inputAnswer: '',
    options: [
      { id: 'initial-option-1', text: '', isCorrect: false },
      { id: 'initial-option-2', text: '', isCorrect: false },
    ],
  };
}

function createOptionId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `option-${Date.now()}-${Math.random()}`;
}

export function CreateQuizForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuizFormValues>({
    resolver: zodResolver(quizSchema),
    mode: 'onBlur',
    defaultValues: { title: '', questions: [defaultQuestion()] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'questions' });

  async function submit(values: QuizFormValues) {
    setSubmitError(null);
    const payload: CreateQuizPayload = {
      title: values.title.trim(),
      questions: values.questions.map((question) => {
        const base = { text: question.text.trim(), type: question.type };
        if (question.type === 'boolean') {
          return { ...base, booleanAnswer: question.booleanAnswer };
        }
        if (question.type === 'input') {
          return { ...base, inputAnswer: question.inputAnswer.trim() };
        }

        const options = question.options
          .filter((option) => option.text.trim())
          .map((option) => ({ ...option, text: option.text.trim() }));
        return {
          ...base,
          options: options.map((option) => option.text),
          checkboxAnswers: options
            .filter((option) => option.isCorrect)
            .map((option) => option.text),
        };
      }),
    };

    try {
      const quiz = await quizApi.create(payload);
      router.push(`/quizzes/${quiz.id}`);
    } catch (caught) {
      setSubmitError(caught instanceof Error ? caught.message : 'Could not create the quiz.');
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-6">
      <section className="rounded-[2rem] border border-black/[0.07] bg-white p-6 shadow-card sm:p-8">
        <label htmlFor="title" className="mb-3 block text-sm font-bold">
          Quiz title
        </label>
        <input
          id="title"
          className="field text-base"
          placeholder="e.g. Frontend foundations"
          aria-invalid={Boolean(errors.title)}
          {...register('title')}
        />
        {errors.title && <FieldError>{errors.title.message}</FieldError>}
      </section>

      <div className="space-y-5">
        {fields.map((field, index) => (
          <QuestionEditor
            key={field.id}
            index={index}
            count={fields.length}
            control={control}
            register={register}
            setValue={setValue}
            watch={watch}
            errors={errors}
            onRemove={() => remove(index)}
          />
        ))}
      </div>

      {errors.questions?.root?.message && <FieldError>{errors.questions.root.message}</FieldError>}

      <button
        type="button"
        onClick={() => append(defaultQuestion())}
        className="focus-ring flex w-full items-center justify-center gap-2 rounded-[1.5rem] border border-dashed border-black/20 bg-white/45 px-5 py-5 text-sm font-bold transition hover:border-leaf-500 hover:bg-leaf-50"
      >
        <CirclePlus aria-hidden="true" size={19} /> Add another question
      </button>

      {submitError && (
        <div role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {submitError}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/quizzes" className="button-secondary">
          <ArrowLeft aria-hidden="true" size={17} /> Cancel
        </Link>
        <button type="submit" disabled={isSubmitting} className="button-primary min-w-40">
          {isSubmitting ? (
            <LoaderCircle aria-hidden="true" className="animate-spin" size={18} />
          ) : (
            <Check aria-hidden="true" size={18} />
          )}
          {isSubmitting ? 'Creating…' : 'Create quiz'}
        </button>
      </div>
    </form>
  );
}

interface QuestionEditorProps {
  index: number;
  count: number;
  control: Control<QuizFormValues>;
  register: UseFormRegister<QuizFormValues>;
  setValue: UseFormSetValue<QuizFormValues>;
  watch: UseFormWatch<QuizFormValues>;
  errors: FieldErrors<QuizFormValues>;
  onRemove: () => void;
}

function QuestionEditor({
  index,
  count,
  control,
  register,
  setValue,
  watch,
  errors,
  onRemove,
}: QuestionEditorProps) {
  const question = watch(`questions.${index}`);
  const questionErrors = errors.questions?.[index];
  const options = question.options ?? [];

  function updateOptions(nextOptions: FormQuestion['options']) {
    setValue(`questions.${index}.options`, nextOptions, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }

  return (
    <section className="rounded-[2rem] border border-black/[0.07] bg-white p-6 shadow-card sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-ink text-sm font-extrabold text-white">
            {index + 1}
          </span>
          <h2 className="font-bold">Question {index + 1}</h2>
        </div>
        <button
          type="button"
          onClick={onRemove}
          disabled={count === 1}
          aria-label={`Remove question ${index + 1}`}
          className="focus-ring rounded-full p-2 text-black/35 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-25"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-[1fr_13rem]">
        <div>
          <label htmlFor={`question-${index}`} className="mb-2 block text-sm font-bold">
            Question text
          </label>
          <input
            id={`question-${index}`}
            className="field"
            placeholder="What would you like to ask?"
            aria-invalid={Boolean(questionErrors?.text)}
            {...register(`questions.${index}.text`)}
          />
          {questionErrors?.text && <FieldError>{questionErrors.text.message}</FieldError>}
        </div>
        <div>
          <label htmlFor={`type-${index}`} className="mb-2 block text-sm font-bold">
            Answer type
          </label>
          <select id={`type-${index}`} className="field" {...register(`questions.${index}.type`)}>
            <option value="boolean">True / False</option>
            <option value="input">Short answer</option>
            <option value="checkbox">Multiple choice</option>
          </select>
        </div>
      </div>

      <div className="mt-6 border-t border-black/[0.07] pt-6">
        {question.type === 'boolean' && (
          <fieldset>
            <legend className="mb-3 text-sm font-bold">Correct answer</legend>
            <Controller
              control={control}
              name={`questions.${index}.booleanAnswer`}
              render={({ field }) => (
                <div className="grid gap-3 sm:grid-cols-2">
                  {[true, false].map((value) => (
                    <label
                      key={String(value)}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/10 bg-paper/60 p-4 text-sm font-semibold transition hover:border-leaf-500/50"
                    >
                      <input
                        type="radio"
                        checked={field.value === value}
                        onChange={() => field.onChange(value)}
                        className="size-4 accent-leaf-600"
                      />
                      {value ? 'True' : 'False'}
                    </label>
                  ))}
                </div>
              )}
            />
          </fieldset>
        )}

        {question.type === 'input' && (
          <div>
            <label htmlFor={`answer-${index}`} className="mb-2 block text-sm font-bold">
              Correct short answer
            </label>
            <input
              id={`answer-${index}`}
              className="field"
              placeholder="Type the expected answer"
              aria-invalid={Boolean(questionErrors?.inputAnswer)}
              {...register(`questions.${index}.inputAnswer`)}
            />
            {questionErrors?.inputAnswer && (
              <FieldError>{questionErrors.inputAnswer.message}</FieldError>
            )}
          </div>
        )}

        {question.type === 'checkbox' && (
          <fieldset>
            <legend className="text-sm font-bold">Answer options</legend>
            <p className="mt-1 text-xs leading-5 text-black/45">
              Check every option that should be correct.
            </p>
            <div className="mt-4 space-y-3">
              {options.map((option, optionIndex) => (
                <div key={option.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={option.isCorrect}
                    onChange={(event) =>
                      updateOptions(
                        options.map((item, itemIndex) =>
                          itemIndex === optionIndex
                            ? { ...item, isCorrect: event.target.checked }
                            : item,
                        ),
                      )
                    }
                    aria-label={`Mark option ${optionIndex + 1} as correct`}
                    className="size-5 shrink-0 rounded accent-leaf-600"
                  />
                  <input
                    value={option.text}
                    onChange={(event) =>
                      updateOptions(
                        options.map((item, itemIndex) =>
                          itemIndex === optionIndex ? { ...item, text: event.target.value } : item,
                        ),
                      )
                    }
                    aria-label={`Option ${optionIndex + 1}`}
                    className="field"
                    placeholder={`Option ${optionIndex + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateOptions(options.filter((_, itemIndex) => itemIndex !== optionIndex))
                    }
                    disabled={options.length <= 2}
                    aria-label={`Remove option ${optionIndex + 1}`}
                    className="focus-ring rounded-full p-2 text-black/30 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-20"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
            {questionErrors?.options?.message && (
              <FieldError>{questionErrors.options.message}</FieldError>
            )}
            <button
              type="button"
              onClick={() =>
                updateOptions([...options, { id: createOptionId(), text: '', isCorrect: false }])
              }
              className="focus-ring mt-4 inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-bold text-leaf-700 hover:bg-leaf-50"
            >
              <Plus size={16} /> Add option
            </button>
          </fieldset>
        )}
      </div>
    </section>
  );
}

function FieldError({ children }: { children?: React.ReactNode }) {
  return <p className="mt-2 text-xs font-semibold text-red-600">{children}</p>;
}
