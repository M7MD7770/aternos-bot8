import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateBot, type CreateBotInput } from "@/hooks/use-bots";
import { api } from "@shared/routes";
import { Loader2, Plus } from "lucide-react";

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
    },
  });

  const onSubmit = (data: CreateBotInput) => {
    createBot.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Bot Created",
          description: `Successfully added ${data.username} for ${data.serverIp}`,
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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg" 
          className="rounded-xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 font-semibold"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Bot
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] border-border/50 bg-card/95 backdrop-blur-xl shadow-2xl rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display font-bold">Add Minecraft Bot</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Configure a new bot to keep your server active.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
            <FormField
              control={form.control}
              name="serverIp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Server IP</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="play.example.com" 
                      className="rounded-xl bg-secondary/50 border-transparent focus:border-primary/50 focus:bg-secondary"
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
                  <FormLabel>Bot Username</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="AFK_Bot_01" 
                      className="rounded-xl bg-secondary/50 border-transparent focus:border-primary/50 focus:bg-secondary"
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
                  <FormLabel>Minecraft Version</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="1.20.4" 
                      className="rounded-xl bg-secondary/50 border-transparent focus:border-primary/50 focus:bg-secondary"
                      {...field} 
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end pt-2">
              <Button 
                type="submit" 
                disabled={createBot.isPending}
                className="w-full rounded-xl py-6 font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {createBot.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Bot"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
