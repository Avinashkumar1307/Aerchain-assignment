import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Loader2, AlertCircle } from 'lucide-react';
import Modal from './ui/Modal';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import { useVoiceRecording } from '../hooks/useVoiceRecording';
import { taskAPI } from '../services/api';
import toast from 'react-hot-toast';

const VoiceInputModal = ({ isOpen, onClose, onTaskCreated }) => {
  const {
    isRecording,
    transcript,
    isSupported,
    error: voiceError,
    startRecording,
    stopRecording,
    resetTranscript,
  } = useVoiceRecording();

  const [isParsing, setIsParsing] = useState(false);
  const [parsedData, setParsedData] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form state for editing parsed data
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    status: 'To Do',
    dueDate: '',
  });

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      resetTranscript();
      setParsedData(null);
      setFormData({
        title: '',
        description: '',
        priority: 'Medium',
        status: 'To Do',
        dueDate: '',
      });
    }
  }, [isOpen]);

  // Update form when transcript changes and stops
  useEffect(() => {
    if (transcript && !isRecording && !parsedData) {
      handleParseTranscript();
    }
  }, [isRecording, transcript]);

  const handleParseTranscript = async () => {
    if (!transcript.trim()) return;

    setIsParsing(true);
    try {
      const response = await taskAPI.parseVoice(transcript);
      const parsed = response.data.parsed;

      setParsedData(parsed);
      setFormData({
        title: parsed.title || '',
        description: parsed.description || '',
        priority: parsed.priority || 'Medium',
        status: parsed.status || 'To Do',
        dueDate: parsed.dueDate
          ? new Date(parsed.dueDate).toISOString().slice(0, 16)
          : '',
      });

      if (!response.data.aiSuccess) {
        toast.error('AI parsing had issues, please review the fields');
      }
    } catch (error) {
      console.error('Error parsing transcript:', error);
      toast.error('Failed to parse voice input');
      // Fallback: use transcript as title
      setFormData({
        ...formData,
        title: transcript,
      });
    } finally {
      setIsParsing(false);
    }
  };

  const handleCreateTask = async () => {
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }

    setIsCreating(true);
    try {
      const taskData = {
        ...formData,
        dueDate: formData.dueDate || null,
        voiceTranscript: transcript,
      };

      const response = await taskAPI.createTask(taskData);
      toast.success('Task created successfully!');
      onTaskCreated(response.data.data);
      onClose();
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task');
    } finally {
      setIsCreating(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (!isSupported) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Voice Input Not Supported">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <AlertCircle className="w-16 h-16 text-yellow-500 mb-4" />
          <p className="text-gray-600 mb-4">
            Voice recognition is not supported in your browser.
          </p>
          <p className="text-sm text-gray-500">
            Please use Google Chrome or Microsoft Edge for voice input features.
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Task with Voice" size="lg">
      <div className="space-y-6">
        {/* Voice Recording Section */}
        {!parsedData && (
          <div className="flex flex-col items-center py-8">
            <div className="mb-6">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`p-8 rounded-full transition-all ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                    : 'bg-primary-500 hover:bg-primary-600'
                } text-white shadow-lg`}
              >
                {isRecording ? (
                  <MicOff className="w-12 h-12" />
                ) : (
                  <Mic className="w-12 h-12" />
                )}
              </button>
            </div>

            <p className="text-lg font-medium text-gray-900 mb-2">
              {isRecording ? 'Listening...' : 'Click to start recording'}
            </p>
            <p className="text-sm text-gray-500 text-center max-w-md">
              {isRecording
                ? 'Speak naturally about your task. Click the button again when done.'
                : 'Describe your task, including priority, due date, and any details.'}
            </p>

            {voiceError && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {voiceError}
              </div>
            )}

            {transcript && (
              <div className="mt-6 w-full p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-2">Transcript:</p>
                <p className="text-gray-900">{transcript}</p>
              </div>
            )}

            {isParsing && (
              <div className="mt-4 flex items-center gap-2 text-primary-600">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Parsing your input with AI...</span>
              </div>
            )}
          </div>
        )}

        {/* Parsed Data Review Section */}
        {parsedData && !isParsing && (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-2">
                Original Transcript:
              </p>
              <p className="text-sm text-blue-700">{transcript}</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">
                Review and Edit Task Details
              </h3>

              <Input
                label="Title *"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Task title"
                required
              />

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Task description (optional)"
                  rows="3"
                  className="input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  options={[
                    { value: 'Low', label: 'Low' },
                    { value: 'Medium', label: 'Medium' },
                    { value: 'High', label: 'High' },
                    { value: 'Urgent', label: 'Urgent' },
                  ]}
                />

                <Select
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  options={[
                    { value: 'To Do', label: 'To Do' },
                    { value: 'In Progress', label: 'In Progress' },
                    { value: 'Done', label: 'Done' },
                  ]}
                />
              </div>

              <Input
                label="Due Date"
                name="dueDate"
                type="datetime-local"
                value={formData.dueDate}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleCreateTask}
                disabled={isCreating || !formData.title.trim()}
                className="flex-1"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  'Create Task'
                )}
              </Button>
              <Button
                onClick={() => {
                  resetTranscript();
                  setParsedData(null);
                }}
                variant="secondary"
              >
                Start Over
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default VoiceInputModal;
