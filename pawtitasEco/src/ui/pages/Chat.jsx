import { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { MainLayout } from '../layouts/MainLayout';
import { mockVendors } from '../../infrastructure/services/vendorService';

export function Chat() {
  const { messages, sendMessage, loadConversation, currentUser } = useContext(AppContext);
  const [messageText, setMessageText] = useState('');
  const [selectedVendor] = useState(mockVendors[0]);

  useEffect(() => {
    loadConversation(selectedVendor.id);
  }, [selectedVendor.id, loadConversation]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (messageText.trim()) {
      sendMessage(selectedVendor.id, messageText);
      setMessageText('');
    }
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-8"> Chat </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Lista de vendedores */}
        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-lg">Vendedores</h2>
              <div className="space-y-2">
                {mockVendors.map((vendor) => (
                  <button
                    key={vendor.id}
                    className="p-3 bg-green-100 rounded-lg text-left hover:bg-green-200 transition w-full"
                  >
                    <div className="font-semibold text-green-700">{vendor.name}</div>
                    <div className="text-xs text-green-600">{vendor.email}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="lg:col-span-3 card bg-base-100 shadow-lg flex flex-col h-96">
          {/* Encabezado */}
          <div className="card-body border-b pb-4">
            <h2 className="card-title">{selectedVendor.name}</h2>
            <p className="text-sm text-gray-600">{selectedVendor.description}</p>
          </div>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat ${msg.sender === currentUser.id ? 'chat-end' : 'chat-start'}`}
              >
                <div className={`chat-bubble ${msg.sender === currentUser.id ? 'chat-bubble-primary' : 'chat-bubble-secondary'}`}>
                  {msg.content}
                </div>
                <div className="chat-footer opacity-50 text-xs">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t p-4">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Escribe tu mensaje..."
                className="input input-bordered flex-1"
              />
              <button type="submit" className="btn btn-primary">
                Enviar
              </button>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
