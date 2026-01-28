import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateBot, type CreateBotInput } from "@/hooks/use-bots";
import { api } from "@shared/routes";
import { Loader2, Plus, Server, User, Gamepad2, Zap, Sword, Eye, Footprints, Sparkles } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export function CreateBotDialog() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createBot = useCreateBot();

  const form = useForm<CreateBotInput>({
    resolver: zodResolver(api.bots.create.input),
    defaultValues: {
      serverIp: "",
      username: "",
      version: "1.20.4",
      canJump: true,
      canHit: true,
      canLook: true,
      canWalk: false,
    },
  });

  const onSubmit = (data: CreateBotInput) => {
    createBot.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Bot Created Successfully",
          description: `${data.username} is ready to connect to ${data.serverIp}`,
        });
        setOpen(false);
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const behaviorSettings = [
    { id: 'canJump', label: 'Auto Jump', icon: Zap, description: 'Periodically jump to stay active' },
    { id: 'canHit', label: 'Auto Attack', icon: Sword, description: 'Swing arm to simulate activity' },
    { id: 'canLook', label: 'Look Around', icon: Eye, description: 'Random head movement' },
    { id: 'canWalk', label: 'Walk Forward', icon: Footprints, description: 'Continuous forward movement' },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg" 
          className="rounded-xl bg-gradient-to-r from-primary via-primary/90 to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 font-bold btn-glow group"
          data-testid="button-add-bot"
        >
          <div className="relative mr-2">
            <Plus className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" />
          </div>
          Add New Bot
          <Sparkles className="w-4 h-4 ml-2 opacity-50" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px] border-white/10 bg-gradient-to-br from-card via-card to-card/95 backdrop-blur-xl shadow-2xl rounded-2xl overflow-y-auto max-h-[90vh] p-0">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="p-6">
          <DialogHeader className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20">
                <Gamepad2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-2xl font-display font-bold">Add Minecraft Bot</DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm">
                  Configure a new bot to keep your server active 24/7
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="serverIp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold flex items-center gap-2">
                        <Server className="w-4 h-4 text-muted-foreground" />
                        Server Address
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="play.example.com:25565" 
                          className="h-12 rounded-xl bg-secondary/30 border-white/10 focus:border-primary/50 focus:bg-secondary/50 font-mono text-sm"
                          data-testid="input-server-ip"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        Bot Username
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="AFK_Bot_01" 
                          className="h-12 rounded-xl bg-secondary/30 border-white/10 focus:border-primary/50 focus:bg-secondary/50"
                          data-testid="input-username"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="version"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold flex items-center gap-2">
                        <Gamepad2 className="w-4 h-4 text-muted-foreground" />
                        Minecraft Version
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="1.20.4" 
                          className="h-12 rounded-xl bg-secondary/30 border-white/10 focus:border-primary/50 focus:bg-secondary/50 font-mono"
                          data-testid="input-version"
                          {...field} 
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 p-4 bg-secondary/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5" />
                  Anti-AFK Behaviors
                </h4>
                <div className="grid gap-2">
                  {behaviorSettings.map((setting) => (
                    <FormField
                      key={setting.id}
                      control={form.control}
                      name={setting.id as keyof CreateBotInput}
                      render={({ field }) => (
                        <FormItem className={cn(
                          "flex items-center justify-between p-3 rounded-xl border transition-all",
                          field.value 
                            ? "bg-primary/5 border-primary/20" 
                            : "bg-secondary/20 border-white/5"
                        )}>
                          <div className="flex items-center gap-3">
                            <div className={cn(
                              "p-1.5 rounded-lg transition-colors",
                              field.value 
                                ? "bg-primary/10 text-primary" 
                                : "bg-secondary/50 text-muted-foreground"
                            )}>
                              <setting.icon className="w-4 h-4" />
                            </div>
                            <div>
                              <FormLabel className="text-sm font-semibold cursor-pointer block mb-0">
                                {setting.label}
                              </FormLabel>
                              <span className="text-[11px] text-muted-foreground">{setting.description}</span>
                            </div>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value as boolean ?? true}
                              onCheckedChange={field.onChange}
                              data-testid={`switch-${setting.id}`}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={createBot.isPending}
                className="w-full h-14 rounded-xl font-bold text-base bg-gradient-to-r from-primary via-primary/90 to-primary/80 text-white hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all btn-glow"
                data-testid="button-create-bot"
              >
                {createBot.isPending ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Creating Bot...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Create Bot
                  </div>
                )}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
